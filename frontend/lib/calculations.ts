export function calculateSIP(monthly:number, annualReturn:number, months:number) {
  const i = annualReturn / 100 / 12;
  if (!i) return monthly * months;
  return monthly * (((Math.pow(1 + i, months) - 1) / i) * (1 + i));
}
export function calculateFD(principal:number, annualRate:number, months:number) {
  const years = months / 12;
  return principal * Math.pow(1 + annualRate / 100 / 4, 4 * years);
}
export function calculateRD(monthly:number, annualRate:number, months:number) {
  const i = annualRate / 100 / 12;
  if (!i) return monthly * months;
  return monthly * ((Math.pow(1 + i, months) - 1) / i);
}
