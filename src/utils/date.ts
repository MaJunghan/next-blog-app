export function formatDate(isoOrStr: string) {
  const d = new Date(isoOrStr.replace(' ', 'T'));
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}.${mm}.${dd}`;
}
