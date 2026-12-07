export interface SubcategoryPriceRecord {
  id: string;
  subcategory_name: string;
  default_price?: number | null;
}

export interface SubcategoryPriceChange {
  id: string;
  subcategoryName: string;
  price: number;
}

export function buildSubcategoryPriceChanges(
  subcategories: SubcategoryPriceRecord[],
  priceUpdates: Record<string, string | undefined>,
): SubcategoryPriceChange[] {
  return subcategories.flatMap((subcategory) => {
    const rawPrice = priceUpdates[subcategory.id]?.trim();
    if (!rawPrice) return [];

    const price = Number(rawPrice);
    if (!Number.isFinite(price) || price <= 0 || price === subcategory.default_price) return [];

    return [{ id: subcategory.id, subcategoryName: subcategory.subcategory_name, price }];
  });
}