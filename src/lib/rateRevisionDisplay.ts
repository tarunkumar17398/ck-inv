export type NewRateTone = "on-target" | "below-target" | "above-target" | "neutral";

export type NewRatePreset = "all" | "below" | "on-target" | "above";

export interface NewRateBounds {
  min: number | null;
  max: number | null;
}

export function calculateNewRatePerKg(price: number | null, weightKg: number | null): number | null {
  if (price === null || weightKg === null || !Number.isFinite(price) || !Number.isFinite(weightKg) || weightKg <= 0) {
    return null;
  }

  return Math.round(price / weightKg);
}

export function getNewRateDifferencePercent(rate: number | null, targetRate: number): number | null {
  if (rate === null || !Number.isFinite(targetRate) || targetRate <= 0) return null;
  return ((rate - targetRate) / targetRate) * 100;
}

export function getNewRateTone(rate: number | null, targetRate: number): NewRateTone {
  const difference = getNewRateDifferencePercent(rate, targetRate);
  if (difference === null) return "neutral";
  if (Math.abs(difference) <= 2) return "on-target";
  if (difference < 0) return "below-target";
  if (difference > 5) return "above-target";
  return "neutral";
}

export function getNewRatePresetBounds(preset: NewRatePreset, targetRate: number): NewRateBounds {
  if (preset === "all" || !Number.isFinite(targetRate) || targetRate <= 0) {
    return { min: null, max: null };
  }

  const onTargetMin = Math.ceil(targetRate * 0.98);
  const onTargetMax = Math.floor(targetRate * 1.02);

  if (preset === "below") return { min: null, max: onTargetMin - 1 };
  if (preset === "on-target") return { min: onTargetMin, max: onTargetMax };
  return { min: onTargetMax + 1, max: null };
}

export function matchesNewRateRange(rate: number | null, min: number | null, max: number | null): boolean {
  if (min === null && max === null) return true;
  if (rate === null) return false;
  return (min === null || rate >= min) && (max === null || rate <= max);
}