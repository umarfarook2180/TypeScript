// src/SearchUtils.ts
// =====================
// Search & Filter Utilities
// =====================
/**
 * Filters products by category
 */
export function filterByCategory(products, category) {
    return products.filter((product) => product.category === category);
}
/**
 * Searches products by tag
 * Safely handles optional `tags`
 */
export function searchByTag(products, tag) {
    return products.filter((product) => { var _a; return (_a = product.tags) === null || _a === void 0 ? void 0 : _a.includes(tag); });
}
/**
 * Bonus: Generic predicate-based filter
 */
export function filterProducts(products, predicate) {
    return products.filter(predicate);
}
