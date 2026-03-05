// src/types.ts

// =====================
// Product Interface
// =====================

export interface Product {
  id: number;
  name: string;
  category: "Electronics" | "Apparel" | "Home" | "Grocery";
  price: number;
  stock: number;
  isAvailable: boolean;
  tags?: string[];
}

// =====================
// Type Aliases
// =====================

export type ProductList = Product[];

// Bonus (Reusable Operation Signature)
export type ProductOperation = (products: ProductList) => ProductList;
  