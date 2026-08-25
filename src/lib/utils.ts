/**
 * Small shared helpers. Keep this file free of framework-specific imports
 * so it stays easy to unit test.
 */

export function formatCurrency(value: number | string, currency = "USD"): string {
  const amount = typeof value === "string" ? Number(value) : value;
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
}

export function initials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}
