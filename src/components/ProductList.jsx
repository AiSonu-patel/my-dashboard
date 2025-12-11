// src/components/ProductList.jsx
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ProductList({ products }) {
  const { theme } = useContext(ThemeContext);

  const card =
    theme === "dark"
      ? "bg-gray-800 text-white border border-gray-700 shadow"
      : "bg-white text-gray-900 shadow";

  const textSecondary = theme === "dark" ? "text-gray-400" : "text-gray-600";
  const textDescription = theme === "dark" ? "text-gray-300" : "text-gray-700";

  const imageBox =
    theme === "dark"
      ? "bg-gray-700 text-gray-400"
      : "bg-gray-100 text-gray-400";

  const buttonPrimary =
    theme === "dark"
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : "bg-blue-600 text-white hover:bg-blue-700";

  const buttonSecondary =
    theme === "dark"
      ? "border border-gray-500 text-gray-300"
      : "border text-gray-700";

  if (!products || products.length === 0) {
    return (
      <div
        className={`p-6 rounded shadow text-center ${
          theme === "dark"
            ? "bg-gray-800 text-gray-300 border border-gray-700"
            : "bg-white text-gray-900"
        }`}
      >
        No products found
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p) => (
        <div key={p.id} className={`${card} rounded-lg p-4 flex flex-col`}>
          {/* Image */}
          <div
            className={`h-36 rounded mb-4 flex items-center justify-center ${imageBox}`}
          >
            <span className="text-sm">{p.image}</span>
          </div>

          {/* Content */}
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{p.name}</h3>
            <p className={`text-sm mt-1 ${textSecondary}`}>
              {p.category} • ${p.price}
            </p>
            <p className={`text-sm mt-3 ${textDescription}`}>
              {p.description}
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-4 flex gap-2">
            <button className={`flex-1 px-3 py-2 rounded ${buttonPrimary}`}>
              Buy
            </button>
            <button className={`flex-1 px-3 py-2 rounded ${buttonSecondary}`}>
              Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
