/** "Asia/Kolkata" -> "Belagavi, Karnataka", "Asia/Jakarta" -> "Jakarta". */
const CITY_OVERRIDES: Record<string, string> = {
  "Asia/Kolkata": "Belagavi, Karnataka",
  "Asia/Calcutta": "Belagavi, Karnataka",
};

export function cityFromTimeZone(timeZone: string): string {
  if (CITY_OVERRIDES[timeZone]) return CITY_OVERRIDES[timeZone];
  const city = timeZone.split("/").pop() ?? "";
  return city.replace(/_/g, " ");
}
