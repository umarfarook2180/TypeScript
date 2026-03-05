// src/Reporting.ts
// =====================
// Reporting Utilities
// =====================
/**
 * Calculates total inventory value
 * (price × stock for each product)
 */
export function getInventoryValue(products) {
    return products.reduce((total, product) => total + product.price * product.stock, 0);
}
/**
 * Returns category-wise product count
 */
export function getCategoryWiseCount(products) {
    return products.reduce((countMap, product) => {
        countMap[product.category] =
            (countMap[product.category] || 0) + 1;
        return countMap;
    }, {});
}
