import React, { createContext, useState, useMemo, useCallback } from "react";

 // Simple dummy product list (replace with an API call if needed)
const PRODUCTS = [
  { id: 1, name: "Minimal Laptop", category: "Electronics", price: 999, description: "Thin, fast laptop" },
  { id: 2, name: "Running Shoes", category: "Footwear", price: 120, description: "Comfortable running shoes" },
  { id: 3, name: "Desk Lamp", category: "Home", price: 45, description: "LED desk lamp" },
  { id: 4, name: "Wireless Mouse", category: "Electronics", price: 29, description: "Ergonomic mouse" },
  { id: 5, name: "Casual T-Shirt", category: "Apparel", price: 19, description: "Soft cotton tee" },
  { id: 6, name: "Noise Cancelling Headphones", category: "Electronics", price: 199, description: "Great for focus" },
  { id: 7, name: "Coffee Mug", category: "Home", price: 12, description: "Ceramic mug" },
  { id: 8, name: "Backpack", category: "Apparel", price: 69, description: "Everyday backpack" },
  { id: 9, name: "Socks (3-pack)", category: "Apparel", price: 12, description: "Comfort socks" },
  { id: 10, name: "Smart Watch", category: "Electronics", price: 249, description: "Keep your fitness" },
  { id: 11, name: "Office Chair", category: "Home", price: 299, description: "Ergonomic office chair" },
  { id: 12, name: "Sunglasses", category: "Apparel", price: 89, description: "UV protection" },
  { id: 13, name: "Hiking Boots", category: "Footwear", price: 150, description: "Rugged boots" },
  { id: 14, name: "Bluetooth Speaker", category: "Electronics", price: 79, description: "Portable sound" },
  { id: 15, name: "Throw Pillow", category: "Home", price: 35, description: "Soft decorative pillow" },
  { id: 16, name: "Formal Shoes", category: "Footwear", price: 140, description: "Leather formal shoes" },
  { id: 17, name: "Sports Cap", category: "Apparel", price: 22, description: "Breathable cap" },
  { id: 18, name: "Tablet", category: "Electronics", price: 399, description: "Lightweight tablet" },
  { id: 19, name: "Area Rug", category: "Home", price: 220, description: "Cozy rug 5x7" },
  { id: 20, name: "Slip-Ons", category: "Footwear", price: 55, description: "Easy slip shoes" },
];

// creating context
export const ProductContext = createContext(null);

// provider component
export function ProductProvider({ children }) {

  // state variables
  const [products] = useState(PRODUCTS); // static list (could be fetched)
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(6);

  // derive available categories
  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, [products]);

  // filter function (memoized),(expensive)
  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);

    return products.filter((p) => {
      if (s && !p.name.toLowerCase().includes(s) && !p.description.toLowerCase().includes(s)) return false;
      if (category !== "All" && p.category !== category) return false;
      if (min !== null && p.price < min) return false;
      if (max !== null && p.price > max) return false;
      return true;
    });
  }, [products, search, category, minPrice, maxPrice]); // only runs when dependencies change

  // pagination calculations
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));

  // paginated results
  const paginated = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page, perPage]);

  // reset page when filters change
  const resetPage = useCallback(() => setPage(1), []);

  // handlers (useCallback for stable references)
  const handleSearch = useCallback((val) => { setSearch(val); resetPage(); }, [resetPage]);
  const handleCategory = useCallback((val) => { setCategory(val); resetPage(); }, [resetPage]);
  const handlePrice = useCallback((min, max) => { setMinPrice(min); setMaxPrice(max); resetPage(); }, [resetPage]);
  const handlePerPage = useCallback((n) => { setPerPage(n); setPage(1); }, []);
  const handleGotoPage = useCallback((p) => { setPage(p); }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        search, category, minPrice, maxPrice, page, perPage,
        filtered, paginated, totalItems, totalPages,
        setSearch: handleSearch,
        setCategory: handleCategory,
        setPrice: handlePrice,
        setPerPage: handlePerPage,
        gotoPage: handleGotoPage,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}
