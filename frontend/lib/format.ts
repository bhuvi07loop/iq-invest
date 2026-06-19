export function currency(value: number | string | undefined) {
  const amount = Number(value || 0);
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}
export function signedCurrency(value: number | string | undefined) {
  const amount = Number(value || 0);
  return `${amount > 0 ? '+' : ''}${currency(amount)}`;
}
export function pct(value: number | string | undefined) { return `${Number(value || 0).toFixed(2)}%`; }
