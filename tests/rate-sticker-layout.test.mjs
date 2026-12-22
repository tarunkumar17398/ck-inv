import { describe, expect, test } from "bun:test";
import { buildRateStickerLabels, setCardType, summarizeRateStickerLabels } from "../src/lib/rateStickerLayout.ts";

const items = ["a", "b", "c", "d", "e"].map((id) => ({ id }));

describe("rate sticker layout", () => {
  test("pairs front-only items two per label", () => {
    const labels = buildRateStickerLabels(items.slice(0, 3), new Set());
    expect(labels).toEqual([
      { kind: "pair", left: { id: "a" }, right: { id: "b" } },
      { kind: "pair", left: { id: "c" }, right: null },
    ]);
  });

  test("gives full cards one label each after the front labels", () => {
    const labels = buildRateStickerLabels(items, new Set(["b", "e"]));
    expect(labels.map((label) => label.kind === "pair" ? `${label.left.id}+${label.right?.id ?? "-"}` : `full:${label.item.id}`))
      .toEqual(["a+c", "d+-", "full:b", "full:e"]);
    expect(summarizeRateStickerLabels(labels)).toEqual({ frontLabels: 2, fullCards: 2, total: 4 });
  });

  test("all full cards produce no front labels", () => {
    const labels = buildRateStickerLabels(items.slice(0, 2), new Set(["a", "b"]));
    expect(summarizeRateStickerLabels(labels)).toEqual({ frontLabels: 0, fullCards: 2, total: 2 });
  });

  test("bulk sets card type for many items", () => {
    const full = setCardType(new Set(["a"]), ["b", "c"], "full");
    expect([...full].sort()).toEqual(["a", "b", "c"]);
    expect([...setCardType(full, ["a", "c"], "front")]).toEqual(["b"]);
  });
});
