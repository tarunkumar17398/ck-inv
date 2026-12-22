# Rate Stickers: front-only or full card

## Why
After a rate revision only the price changes, so normally just the front (left) half of the card is replaced: two fronts print on one 110 × 28 mm label with a cut line. Some cards are old and dusty, so those need a whole new card — front plus barcode and weight — like the Barcode Printer output.

## Build
- Pure helper `src/lib/rateStickerLayout.ts`:
  - `buildRateStickerLabels(items, fullCardIds)` — front-only items paired two per label; full-card items one label each, after the front labels.
  - `summarizeRateStickerLabels` — counts front labels and full cards for the preview.
  - `setCardType(current, ids, type)` — bulk set front/full for many items.
  - Tests in `tests/rate-sticker-layout.test.mjs`.
- `/rate-sticker-print` (`RateStickerPrint.tsx`):
  - New "Card" column with a per-row Front only / Full card toggle.
  - Bulk bar: "Selected → Full card", "Selected → Front only", "Whole list → Full card", "Whole list → Front only", plus a count of selected front vs full.
  - Generate snapshots the card types; preview shows front labels and full cards separately with counts.
  - Full card layout copies `BarcodePrint.tsx` exactly: same front positions, Code128 SVG at 62 mm / −1 mm (38 × 16 mm), weight label (`formatWeightLabel`) centred at 62 mm / 13 mm. Barcode value stays the item code.
  - Cut line applies only to front-only labels. Mark printed works for both.
- `items.weight` added to the sticker query. No database changes. `BarcodePrint.tsx` unchanged.
