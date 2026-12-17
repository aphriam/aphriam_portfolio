export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/**
 * Checks whether a value is missing or still uses a `[ADD_*]` placeholder token.
 */
export function isPlaceholderValue(value) {
  if (!value || typeof value !== 'string') return true;
  const trimmed = value.trim();
  return trimmed.length === 0 || /^\[ADD_[A-Z0-9_]+\]$/.test(trimmed);
}
