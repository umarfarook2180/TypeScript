// src/InventoryUtils.ts
// =====================
// Inventory Utilities
// =====================
/**
 * Returns products with stock less than the given threshold
 */
export function getLowStockProducts(products, threshold) {
    return products.filter((product) => product.stock < threshold);
}
/**
 * Marks products as unavailable if stock is zero
 * Returns a NEW product list (immutable)
 */
export function markUnavailableIfOutOfStock(products) {
    return products.map((product) => product.stock === 0
        ? Object.assign(Object.assign({}, product), { isAvailable: false }) : product);
}
/**
 * Applies discount on price and returns a NEW product list
 * discountRate example: 0.2 for 20%
 */
export function applyDiscount(products, discountRate) {
    return products.map((product) => (Object.assign(Object.assign({}, product), { price: Number((product.price * (1 - discountRate)).toFixed(2)) })));
}
