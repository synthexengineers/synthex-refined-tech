export interface DropdownItem<T = any> {
  value: T;
  label: string;
  disabled?: boolean;
}

/**
 * Normalizes text by decomposing diacritics (NFD), stripping combining marks,
 * and converting to lowercase for accent- and case-insensitive comparisons.
 */
export function normalizeDropdownSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/**
 * Filters dropdown items by matching `item.label` or `String(item.value)`
 * against the trimmed search query without case or accent sensitivity.
 */
export function filterDropdownItems<T>(
  items: DropdownItem<T>[],
  query: string,
): DropdownItem<T>[] {
  const normalizedQuery = normalizeDropdownSearch(query.trim());
  if (!normalizedQuery) {
    return items;
  }

  return items.filter((item) => {
    const normalizedLabel = normalizeDropdownSearch(item.label ?? '');
    const rawValue = item.value != null ? String(item.value) : '';
    const normalizedValue = normalizeDropdownSearch(rawValue);
    return (
      normalizedLabel.includes(normalizedQuery) ||
      normalizedValue.includes(normalizedQuery)
    );
  });
}
