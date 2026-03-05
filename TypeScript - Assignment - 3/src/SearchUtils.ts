// src/SearchUtils.ts

import { Product, ProductList } from "./types.js";

// =====================
// Search & Filter Utilities
// =====================

/**
 * Filters products by category
 */
export function filterByCategory(
  products: ProductList,
  category: Product["category"]
): ProductList {
  return products.filter(
    (product: Product) => product.category === category
  );
}

/**
 * Searches products by tag
 * Safely handles optional `tags`
 */
export function searchByTag(
  products: ProductList,
  tag: string
): ProductList {
  return products.filter(
    (product: Product) => product.tags?.includes(tag)
  );
}

/**
 * Bonus: Generic predicate-based filter
 */
export function filterProducts(
  products: ProductList,
  predicate: (product: Product) => boolean
): ProductList {
  return products.filter(predicate);
}
