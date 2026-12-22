export type StickerCardType = "front" | "full";

export type RateStickerLabel<T> =
  | { kind: "pair"; left: T; right: T | null }
  | { kind: "full"; item: T };

/**
 * Front-only items are paired two per 110 × 28 mm label (cut down the middle).
 * Full-card items get one label each with the barcode side, like the barcode printer.
 * Front labels come first, then full cards, each group keeping the given order.
 */
export function buildRateStickerLabels<T extends { id: string }>(
  items: readonly T[],
  fullCardIds: ReadonlySet<string>,
): RateStickerLabel<T>[] {
  const fronts = items.filter((item) => !fullCardIds.has(item.id));
  const fulls = items.filter((item) => fullCardIds.has(item.id));
  const labels: RateStickerLabel<T>[] = [];
  for (let index = 0; index < fronts.length; index += 2) {
    labels.push({ kind: "pair", left: fronts[index]!, right: fronts[index + 1] ?? null });
  }
  fulls.forEach((item) => labels.push({ kind: "full", item }));
  return labels;
}

export function summarizeRateStickerLabels<T>(labels: readonly RateStickerLabel<T>[]) {
  const frontLabels = labels.filter((label) => label.kind === "pair").length;
  return { frontLabels, fullCards: labels.length - frontLabels, total: labels.length };
}

export function setCardType(
  current: ReadonlySet<string>,
  ids: Iterable<string>,
  type: StickerCardType,
): Set<string> {
  const next = new Set(current);
  for (const id of ids) {
    if (type === "full") next.add(id);
    else next.delete(id);
  }
  return next;
}
