export type Sex = "man" | "vrouw";
export type Status = "goed" | "let-op" | "aandacht";

export function bmi(weightKg: number, heightCm: number): number {
  const m = heightCm / 100;
  if (m <= 0) return 0;
  return Math.round((weightKg / (m * m)) * 10) / 10;
}

export function bmiStatus(v: number): Status {
  if (v >= 18.5 && v < 25) return "goed";
  if ((v >= 17 && v < 18.5) || (v >= 25 && v < 30)) return "let-op";
  return "aandacht";
}

export function fatStatus(pct: number, sex: Sex): Status {
  const [lo, hi, max] = sex === "man" ? [8, 20, 25] : [21, 33, 39];
  if (pct >= lo && pct <= hi) return "goed";
  if (pct > hi && pct <= max) return "let-op";
  return pct < lo ? "let-op" : "aandacht";
}

export function waterStatus(pct: number, sex: Sex): Status {
  const [lo, hi] = sex === "man" ? [50, 65] : [45, 60];
  if (pct >= lo && pct <= hi) return "goed";
  return Math.abs(pct < lo ? lo - pct : pct - hi) <= 5 ? "let-op" : "aandacht";
}

export function visceralStatus(v: number): Status {
  if (v <= 12) return "goed";
  if (v <= 14) return "let-op";
  return "aandacht";
}

export function metabolicAgeStatus(metAge: number, age: number): Status {
  if (metAge <= age) return "goed";
  if (metAge <= age + 5) return "let-op";
  return "aandacht";
}

/** Mifflin-St Jeor basal metabolic rate in kcal/day. */
export function bmr(weightKg: number, heightCm: number, age: number, sex: Sex): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return Math.round(sex === "man" ? base + 5 : base - 161);
}

export function waterNeedLiters(weightKg: number): number {
  return Math.round(weightKg * 0.033 * 10) / 10;
}
