// "OpoLab Pro, próximamente" (fase G): the paid plan does not exist yet, so the
// screen only notes who wants to hear about it and, if they say so, what a
// month of it would be worth to them. Pure data: no network here.

export const PRO_PRICE_OPTIONS = [
  { value: "under_10", label: "Menos de 10 € al mes" },
  { value: "10_15", label: "De 10 a 15 € al mes" },
  { value: "15_25", label: "De 15 a 25 € al mes" },
  { value: "over_25", label: "Más de 25 € al mes" },
] as const;

export type ProPriceChoice = (typeof PRO_PRICE_OPTIONS)[number]["value"];

/** What came in the form, or null when it is empty or not one of ours. */
export function parseProPrice(value: unknown): ProPriceChoice | null {
  const found = PRO_PRICE_OPTIONS.find((option) => option.value === value);

  return found ? found.value : null;
}

export function proPriceLabel(value: string | null | undefined): string {
  return PRO_PRICE_OPTIONS.find((option) => option.value === value)?.label ?? "No lo ha dicho";
}
