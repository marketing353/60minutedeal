export const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
export const miles = (n: number) => Math.round(n).toLocaleString('en-US') + ' mi';
export const num = (n: number) => Math.round(n).toLocaleString('en-US');

/** Standard amortised monthly payment. apr in percent. */
export function monthlyPayment(principal: number, aprPct: number, months: number) {
  if (principal <= 0) return 0;
  const r = aprPct / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export function to12h(t: string) {
  const [h, m] = t.split(':').map(Number);
  const ap = h >= 12 ? 'pm' : 'am';
  const hh = h % 12 || 12;
  return m ? `${hh}:${String(m).padStart(2, '0')}${ap}` : `${hh}${ap}`;
}
