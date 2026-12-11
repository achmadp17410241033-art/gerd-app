import type { ScreeningResult } from "../context/AuthContext";

export function getScreeningRisk(score: number): ScreeningResult["risk"] {
  if (score <= 7) return "Rendah";
  if (score <= 15) return "Sedang";
  return "Tinggi";
}
