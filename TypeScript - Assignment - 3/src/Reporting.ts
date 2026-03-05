// src/Reporting.ts

import { Product, ProductList } from "./types.js";

// =====================
// Reporting Utilities
// =====================

/**
 * Calculates total inventory value
 * (price × stock for each product)
 */
export function getInventoryValue(
  products: ProductList
): number {
  return products.reduce(
    (total: number, product: Product) =>
      total + product.price * product.stock,
    0
  );
}

/**
 * Returns category-wise product count
 */
export function getCategoryWiseCount(
  products: ProductList
): Record<string, number> {
  return products.reduce(
    (countMap: Record<string, number>, product: Product) => {
      countMap[product.category] =
        (countMap[product.category] || 0) + 1;
      return countMap;
    },
    {}
  );
}
  