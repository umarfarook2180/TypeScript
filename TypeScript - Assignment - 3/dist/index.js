// src/index.ts
import { getLowStockProducts, markUnavailableIfOutOfStock, applyDiscount } from "./InventoryUtils.js";
import { searchByTag, filterProducts } from "./SearchUtils.js";
import { getInventoryValue, getCategoryWiseCount } from "./Reporting.js";
// =====================
// Sample Product Data
// =====================
const products = [
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 80000,
        stock: 5,
        isAvailable: true,
        tags: ["eco-friendly", "premium"]
    },
    {
        id: 2,
        name: "T-Shirt",
        category: "Apparel",
        price: 1200,
        stock: 0,
        isAvailable: true,
        tags: ["cotton"]
    },
    {
        id: 3,
        name: "Sofa",
        category: "Home",
        price: 45000,
        stock: 2,
        isAvailable: true
    },
    {
        id: 4,
        name: "Organic Rice",
        category: "Grocery",
        price: 90,
        stock: 50,
        isAvailable: true,
        tags: ["eco-friendly", "organic"]
    }
];
// =====================
// Expose Data for HTML UI
// =====================
// @ts-ignore
window.appData = {
    lowStock: getLowStockProducts(products, 3),
    availability: markUnavailableIfOutOfStock(products),
    inventoryValue: getInventoryValue(products),
    categoryCount: getCategoryWiseCount(products),
    ecoProducts: searchByTag(products, "eco-friendly"),
    discounted: applyDiscount(products, 0.2),
    // bonus example
    highStock: filterProducts(products, (p) => p.stock > 10)
};
console.log("App data ready for UI");
