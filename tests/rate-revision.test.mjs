import { describe, expect, test } from "bun:test";
import {
  applyManualPrice,
  calculateRevisedPrice,
  DEFAULT_RATE_REVISION_SETTINGS,
} from "../src/lib/rateRevision.ts";
import { sortByPriceOrItemCode } from "../src/lib/itemSorting.ts";
import {
  calculateNewRatePerKg,
  getNewRatePresetBounds,
  getNewRateTone,
  matchesNewRateRange,
} from "../src/lib/rateRevisionDisplay.ts";

describe("calculateRevisedPrice", () => {
  test("recognizes legacy decimal kilograms from a plausible current price", () => {
    const result = calculateRevisedPrice({ weight: "5.2", price: 10000 }, DEFAULT_RATE_REVISION_SETTINGS);
    expect(result.weightKg).toBe(5.2);
    expect(result.newPrice).toBe(14000);
    expect(result.note).toBe("Capped");
  });

  test("converts whole-gram stock using the current price per kilogram", () => {
    const result = calculateRevisedPrice({ weight: "5200", price: 10000 }, DEFAULT_RATE_REVISION_SETTINGS);
    expect(result.weightKg).toBe(5.2);
    expect(result.newPrice).toBe(14000);
  });

  test("calculates and rounds a blank price from a weight", () => {
    const result = calculateRevisedPrice({ weight: "5", price: null }, DEFAULT_RATE_REVISION_SETTINGS);
    expect(result.newPrice).toBe(20300);
    expect(result.note).toBe("Revised");
  });

  test("uses ten-rupee rounding below one thousand", () => {
    const result = calculateRevisedPrice({ weight: "0.2", price: null }, DEFAULT_RATE_REVISION_SETTINGS);
    expect(result.newPrice).toBe(810);
  });

  test("skips prices already at or above the configured old-rate threshold", () => {
    const result = calculateRevisedPrice({ weight: "5", price: 20000 }, DEFAULT_RATE_REVISION_SETTINGS);
    expect(result.skipReason).toBe("Already above old rate");
  });

  test("does not reduce an existing price when rounding would otherwise do so", () => {
    const result = calculateRevisedPrice(
      { weight: "0.1", price: 1005 },
      { ...DEFAULT_RATE_REVISION_SETTINGS, maxIncreasePct: 0, oldRateThreshold: 20000 },
    );
    expect(result.newPrice).toBeNull();
    expect(result.skipReason).toBe("No increase needed");
  });

  test("keeps a capped rounded price at or below the cap", () => {
    const settings = { ...DEFAULT_RATE_REVISION_SETTINGS, maxIncreasePct: 39.9 };
    const result = calculateRevisedPrice({ weight: "5", price: 10000 }, settings);
    expect(result.newPrice).toBe(13900);
    expect(result.newPrice).toBeLessThanOrEqual(10000 * 1.399);
  });

  test("flags weights that cannot produce a plausible price per kilogram", () => {
    const result = calculateRevisedPrice({ weight: "not-a-weight", price: 10000 }, DEFAULT_RATE_REVISION_SETTINGS);
    expect(result.skipReason).toBe("Check weight");
  });

  test("allows a manual increase even when formula estimation cannot read weight", () => {
    const calculated = calculateRevisedPrice({ weight: null, price: 500 }, DEFAULT_RATE_REVISION_SETTINGS);
    const result = applyManualPrice(calculated, 500, "700");
    expect(result.newPrice).toBe(700);
    expect(result.note).toBe("Manual");
  });

  test("rejects a manual price decrease", () => {
    const calculated = calculateRevisedPrice({ weight: "1", price: 500 }, DEFAULT_RATE_REVISION_SETTINGS);
    const result = applyManualPrice(calculated, 500, "499");
    expect(result.newPrice).toBeNull();
    expect(result.skipReason).toBe("Price cannot decrease");
  });

  test("rejects a manual price under ₹100", () => {
    const calculated = calculateRevisedPrice({ weight: "1", price: 50 }, DEFAULT_RATE_REVISION_SETTINGS);
    const result = applyManualPrice(calculated, 50, "99");
    expect(result.newPrice).toBeNull();
    expect(result.skipReason).toBe("Minimum price is ₹100");
  });
});

describe("sortByPriceOrItemCode", () => {
  const items = [
    { id: "b", item_code: "B-2", price: 100 },
    { id: "c", item_code: "A-3", price: 300 },
    { id: "a", item_code: "A-1", price: 100 },
    { id: "d", item_code: "D-4", price: null },
  ];
  const fields = (item) => ({ item_code: item.item_code, price: item.price });

  test("sorts current prices high to low and leaves missing prices last", () => {
    expect(sortByPriceOrItemCode(items, "price-desc", fields).map((item) => item.id)).toEqual(["c", "a", "b", "d"]);
  });

  test("sorts current prices low to high and leaves missing prices last", () => {
    expect(sortByPriceOrItemCode(items, "price-asc", fields).map((item) => item.id)).toEqual(["a", "b", "c", "d"]);
  });

  test("sorts by item code", () => {
    expect(sortByPriceOrItemCode(items, "item-code", fields).map((item) => item.id)).toEqual(["a", "c", "b", "d"]);
  });

  test("sorts by new rate high to low and keeps missing rates last", () => {
    const withRates = [
      { id: "b", item_code: "B-2", price: 100, newRate: 2500 },
      { id: "c", item_code: "A-3", price: 300, newRate: 4050 },
      { id: "a", item_code: "A-1", price: 100, newRate: 2500 },
      { id: "d", item_code: "D-4", price: null, newRate: null },
    ];
    expect(sortByPriceOrItemCode(withRates, "new-rate-desc", (item) => item).map((item) => item.id)).toEqual(["c", "a", "b", "d"]);
  });

  test("sorts by new rate low to high", () => {
    const withRates = [
      { id: "b", item_code: "B-2", price: 100, newRate: 2500 },
      { id: "c", item_code: "A-3", price: 300, newRate: 4050 },
      { id: "a", item_code: "A-1", price: 100, newRate: 2500 },
    ];
    expect(sortByPriceOrItemCode(withRates, "new-rate-asc", (item) => item).map((item) => item.id)).toEqual(["a", "b", "c"]);
  });
});

describe("rate revision display", () => {
  test("rounds new price per kilogram to the nearest rupee", () => {
    expect(calculateNewRatePerKg(14000, 5.2)).toBe(2692);
  });

  test("shows no new rate for missing price or non-positive weight", () => {
    expect(calculateNewRatePerKg(14000, null)).toBeNull();
    expect(calculateNewRatePerKg(14000, 0)).toBeNull();
  });

  test("classifies values against the target tolerance", () => {
    expect(getNewRateTone(4050, 4050)).toBe("on-target");
    expect(getNewRateTone(3969, 4050)).toBe("on-target");
    expect(getNewRateTone(3900, 4050)).toBe("below-target");
    expect(getNewRateTone(4253, 4050)).toBe("above-target");
    expect(getNewRateTone(4150, 4050)).toBe("neutral");
  });

  test("provides non-overlapping target chips and filters missing rates only when bounded", () => {
    expect(getNewRatePresetBounds("below", 4050)).toEqual({ min: null, max: 3968 });
    expect(getNewRatePresetBounds("on-target", 4050)).toEqual({ min: 3969, max: 4131 });
    expect(getNewRatePresetBounds("above", 4050)).toEqual({ min: 4132, max: null });
    expect(matchesNewRateRange(null, null, null)).toBe(true);
    expect(matchesNewRateRange(null, 4000, null)).toBe(false);
    expect(matchesNewRateRange(4050, 4000, 4100)).toBe(true);
  });
});