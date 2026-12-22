export type ItemSortOption = "price-desc" | "price-asc" | "item-code" | "new-rate-desc" | "new-rate-asc";

interface SortFields {
  item_code: string;
  price: number | null;
  newRate?: number | null;
}

export function sortByPriceOrItemCode<T>(
  values: readonly T[],
  sort: ItemSortOption,
  getFields: (value: T) => SortFields,
): T[] {
  return [...values].sort((left, right) => {
    const leftFields = getFields(left);
    const rightFields = getFields(right);

    if (sort === "item-code") {
      return leftFields.item_code.localeCompare(rightFields.item_code);
    }

    const sortingNewRate = sort === "new-rate-desc" || sort === "new-rate-asc";
    const leftValue = sortingNewRate ? leftFields.newRate ?? null : leftFields.price;
    const rightValue = sortingNewRate ? rightFields.newRate ?? null : rightFields.price;
    if (leftValue === null) return rightValue === null ? leftFields.item_code.localeCompare(rightFields.item_code) : 1;
    if (rightValue === null) return -1;

    const descending = sort === "price-desc" || sort === "new-rate-desc";
    const priceOrder = descending ? rightValue - leftValue : leftValue - rightValue;
    return priceOrder || leftFields.item_code.localeCompare(rightFields.item_code);
  });
}