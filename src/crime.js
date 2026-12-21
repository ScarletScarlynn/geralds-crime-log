const CATEGORIES = [
  'Suspicious',
  'Chaos',
  'Minor Grievance',
  'Repeat Offense',
  'Questionable',
  'Household Felony',
];

export function cleanCrimeTitle(title) {
  const cleaned = String(title).trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function makeCaseNumber(n) {
  return `Case #${String(n).padStart(3, '0')}`;
}

export function rateSeverity(title) {
  const cleaned = cleanCrimeTitle(title);
  if (!cleaned) return 1;
  const length = cleaned.length;
  return Math.min(5, Math.max(1, Math.ceil(length / 5)));
}

export function pickCategory(title) {
  const cleaned = cleanCrimeTitle(title);
  if (!cleaned) return CATEGORIES[0];
  let hash = 0;
  for (const char of cleaned) {
    hash = (hash * 31 + char.charCodeAt(0)) % 1000000007;
  }
  return CATEGORIES[hash % CATEGORIES.length];
}
