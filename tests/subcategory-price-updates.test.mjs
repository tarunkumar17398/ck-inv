import { describe, expect, test } from "bun:test";
import { buildSubcategoryPriceChanges } from "../src/lib/subcategoryPriceUpdates.ts";

describe("buildSubcategoryPriceChanges", () => {
  const subcategories = [
    { id: "blank", subcategory_name: "Blank price", default_price: 1000 },
    { id: "missing", subcategory_name: "Missing price", default_price: 1200 },
    { id: "invalid", subcategory_name: "Invalid price", default_price: 1400 },
    { id: "zero", subcategory_name: "Zero price", default_price: 1600 },
    { id: "negative", subcategory_name: "Negative price", default_price: 1800 },
  ];

  test("blank, missing, invalid, zero, and negative inputs are skipped", () => {
    expect(buildSubcategoryPriceChanges(subcategories, {
      blank: "",
      invalid: "not a number",
      zero: "0",
      negative: "-10",
    })).toEqual([]);
  });

  test("only a positive changed price becomes a save candidate", () => {
    expect(buildSubcategoryPriceChanges(
      [{ id: "s1", subcategory_name: "Ganesh", default_price: 1000 }],
      { s1: "1250" },
    )).toEqual([{ id: "s1", subcategoryName: "Ganesh", price: 1250 }]);
  });

  test("an unchanged price is not included as a real change", () => {
    expect(buildSubcategoryPriceChanges(
      [{ id: "s1", subcategory_name: "Ganesh", default_price: 1000 }],
      { s1: "1000" },
    )).toEqual([]);
  });
});