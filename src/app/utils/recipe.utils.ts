export function getQtyString(qty: number | null): string {
  if (qty == null) return '';

  const fractions: Record<number, string> = {
    0.5: '1/2 ',
    0.3: '1/3 ',
    0.25: '1/4 ',
  };

  return fractions[qty] ?? String(qty);
}

export function calculateAverage(values: (string | number | null | undefined)[]): number {
  const validValues = values
    .filter(value => value != null && value !== '')
    .map(value => parseFloat(String(value).replace('~', '')))
    .filter(value => Number.isFinite(value));

  return validValues.length
    ? validValues.reduce((sum, value) => sum + value, 0)
    / validValues.length
    : 0;
}

export function toNumber(value: string | number | null | undefined): number | null {
  if (value == null || String(value).trim() === '') {
    return null;
  }

  const number = parseFloat(String(value).replace('~', ''));
  return Number.isFinite(number) ? number : null;
}