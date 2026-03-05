// src/InventoryUtils.ts

import { Product, ProductList, ProductOperation } from "./types.js";

// =====================
// Inventory Utilities
// =====================

/**
 * Returns products with stock less than the given threshold
 */
export function getLowStockProducts(
  products: ProductList,
  threshold: number
): ProductList {
  return products.filter((product: Product) => product.stock < threshold);
}

/**
 * Marks products as unavailable if stock is zero
 * Returns a NEW product list (immutable)
 */
export function markUnavailableIfOutOfStock(
  products: ProductList
): ProductList {
  return products.map((product: Product) =>
    product.stock === 0
      ? { ...product, isAvailable: false }
      : product
  );
}

/**
 * Applies discount on price and returns a NEW product list
 * discountRate example: 0.2 for 20%
 */
export function applyDiscount(
  products: ProductList,
  discountRate: number
): ProductList {
  return products.map((product: Product) => ({
    ...product,
    price: Number((product.price * (1 - discountRate)).toFixed(2))
  }));
}
