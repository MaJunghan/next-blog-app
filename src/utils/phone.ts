export function formatPhoneNumber(val: string) {
  const clean = val.replace(/\D/g, '');
  if (clean.length === 11)
    return clean.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
  if (clean.length === 10)
    return clean.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  return clean;
}
