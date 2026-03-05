
# Product Inventory Manager (TypeScript)

A type-safe inventory utility for ShopSphere Ltd.'s RetailOps team. The code is split into modular files and demonstrates typed business logic, searching, sorting, reporting, and optional/bonus utilities. Runs in the browser (via `index.html`) or in Node after compiling TypeScript. 

## Features Covered
- Typed `Product` interface and `ProductList` alias.
- Inventory utilities: low-stock filter, availability marking, discount application.
- Search utilities: category filter, tag-based search with optional property narrowing.
- Reporting: total inventory value, category-wise counts.
- **Bonus**: reusable `ProductOperation`, generic `filterProducts`, and `sortProducts` by price/name.

## Project Structure
```
/product-inventory-manager/
  ├── index.html                  # Open directly in a browser to see output
  ├── README.md
  ├── tsconfig.json
  ├── package.json                # Optional (for Node builds)
  ├── src/                        # TypeScript source (authoritative)
  │   ├── types.ts
  │   ├── InventoryUtils.ts
  │   ├── SearchUtils.ts
  │   ├── Reporting.ts
  │   └── index.ts
  └── dist/                       # Prebuilt JS modules for quick demo
      ├── types.js
      ├── InventoryUtils.js
      ├── SearchUtils.js
      ├── Reporting.js
      └── index.js
```

## Quick Start (No Build)
1. Extract the ZIP.
2. Double-click `index.html` and open DevTools Console (F12) to see logs. Output is also rendered on the page.

## Build & Run with Node (Optional)
1. Ensure Node.js + TypeScript compiler (`tsc`) are installed.
2. In the project folder, run:
   ```bash
   npm install -g typescript  # if not already installed
   npm run build              # uses tsconfig.json to compile into dist/
   npm start                  # runs node dist/index.js
   ```

## Notes
- The JS in `dist/` mirrors the TS in `src/` for convenience.
- The code uses **ES modules** for browser compatibility.
- All functions have explicit type signatures in TypeScript.
