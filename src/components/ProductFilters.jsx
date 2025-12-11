// src/components/ProductFilters.jsx
import React, { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import { ThemeContext } from "../context/ThemeContext";

export default function ProductFilters() {
  const { categories, category, setCategory, minPrice, maxPrice, setPrice } =
    useContext(ProductContext);

  const { theme } = useContext(ThemeContext);

  const [min, setMin] = useState(minPrice || "");
  const [max, setMax] = useState(maxPrice || "");

  const applyPrice = () => {
    setPrice(min === "" ? "" : min, max === "" ? "" : max);
  };

  const clearFilters = () => {
    setCategory("All");
    setMin("");
    setMax("");
    setPrice("", "");
  };

  const box =
    theme === "dark"
      ? "bg-gray-800 text-white shadow border border-gray-700"
      : "bg-white text-gray-900 shadow";

  const label = theme === "dark" ? "text-gray-300" : "text-gray-800";

  const input =
    theme === "dark"
      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900";

  const buttonPrimary =
    theme === "dark"
      ? "bg-blue-600 text-white"
      : "bg-blue-600 text-white";

  const buttonSecondary =
    theme === "dark"
      ? "border border-gray-500 text-gray-300"
      : "border text-gray-700";

  return (
    <div className={`p-4 rounded-lg ${box}`}>
      <h3 className="font-semibold mb-3">Filters</h3>

      {/* Category */}
      <div className="mb-3">
        <label className={`block text-sm mb-1 ${label}`}>Category</label>
        <select
          className={`w-full border rounded px-3 py-2 ${input}`}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Price */}
      <div className="mb-3">
        <label className={`block text-sm mb-1 ${label}`}>Price range</label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            className={`w-1/2 border rounded px-2 py-1 ${input}`}
            value={min}
            onChange={(e) => setMin(e.target.value)}
          />
          <input
            type="number"
            placeholder="Max"
            className={`w-1/2 border rounded px-2 py-1 ${input}`}
            value={max}
            onChange={(e) => setMax(e.target.value)}
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-2">
          <button
            onClick={applyPrice}
            className={`px-3 py-1 rounded ${buttonPrimary}`}
          >
            Apply
          </button>

          <button
            onClick={clearFilters}
            className={`px-3 py-1 rounded ${buttonSecondary}`}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
