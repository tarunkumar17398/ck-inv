// Pure rules for adding Panchaloha pieces: idol height and price checks.
// Kept free of React and Supabase so they can be tested on their own.

export interface PanchalohaIdol {
  subcategory_name: string;
  default_price: number | null;
  height: string | null;
}

const SINGLE_HEIGHT = /^\s*(\d+(?:\.\d+)?)\s*(?:inches|inch|in|"|''|'|”|″)?\s*$/i;
const HEIGHT_IN_NAME = /(\d+(?:\.\d+)?)\s*inch/i;

function asInches(value: string): string {
  return `${Number(value)}"`;
}

/**
 * Writes one height the same way everywhere: "5", "5 inch", "5in", "5'" → 5"
 * Anything that is not a single height (e.g. "6x4") is returned trimmed, as typed.
 */
export function normalizeHeight(input: string | null | undefined): string {
  const text = (input ?? "").trim();
  if (!text) return "";
  const match = text.match(SINGLE_HEIGHT);
  return match ? asInches(match[1]) : text;
}

/** The height written in an idol's name: "Nataraja - 6 inch" → 6" ("" if none). */
export function heightFromName(name: string | null | undefined): string {
  const match = (name ?? "").match(HEIGHT_IN_NAME);
  return match ? asInches(match[1]) : "";
}

/**
 * The height to show when an idol is picked. The name wins, as in the
 * data cleanup; then the idol's saved height; else blank.
 */
export function defaultHeightForIdol(idol: PanchalohaIdol): string {
  return heightFromName(idol.subcategory_name) || normalizeHeight(idol.height);
}

export type PriceCheck =
  | { kind: "same" }
  | { kind: "fillBlank"; newPrice: number }
  | { kind: "differs"; oldPrice: number; newPrice: number };

/**
 * Compares the price typed for new pieces with the idol's current price.
 * - same / nothing usable typed → no question
 * - idol has no price yet → just save it as the idol's price
 * - different → ask whether to update all unsold pieces
 */
export function checkPiecePrice(idolPrice: number | null, typedPrice: string): PriceCheck {
  const raw = typedPrice.trim();
  if (!raw) return { kind: "same" };
  const newPrice = Number(raw);
  if (!Number.isFinite(newPrice) || newPrice <= 0) return { kind: "same" };
  if (idolPrice == null) return { kind: "fillBlank", newPrice };
  if (Number(idolPrice) === newPrice) return { kind: "same" };
  return { kind: "differs", oldPrice: Number(idolPrice), newPrice };
}
