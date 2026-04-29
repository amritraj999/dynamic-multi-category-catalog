/**
 * Convert an item name to a URL-safe slug.
 * e.g. "Kia Sonet" → "kia-sonet"
 *      "ASUS ROG Zephyrus" → "asus-rog-zephyrus"
 */
export function slugify(name) {
  return name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

/**
 * Group an array of items by their `category` field.
 * Returns an object like { Cars: [...], Bikes: [...] }
 */
export function groupByCategory(items) {
  return items.reduce((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});
}

/**
 * Find a single item by matching its slugified name to the given slug.
 * Returns the item object or undefined.
 */
export function getItemBySlug(items, slug) {
  return items.find((item) => slugify(item.itemname) === slug);
}

/**
 * Return the CSS custom-property value for a given category.
 * Falls back to white for unknown categories.
 */
export function categoryColor(category) {
  const map = {
    Cars:      'var(--cars)',
    Bikes:     'var(--bikes)',
    Phones:    'var(--phones)',
    Computers: 'var(--computers)',
  };
  return map[category] ?? '#fff';
}

/**
 * Preferred display order for categories on the home page.
 */
export const CATEGORY_ORDER = ['Cars', 'Bikes', 'Phones', 'Computers'];
