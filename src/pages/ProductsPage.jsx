import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductFilters from "../components/ProductFilters";
import ProductList from "../components/ProductList";
import Pagination from "../components/Pagination";
import { ThemeContext } from "../context/ThemeContext";

export default function ProductsPage() {
  const ctx = useContext(ProductContext);
  const { theme } = useContext(ThemeContext);

  const pageBg =
    theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900";

  const cardBg =
    theme === "dark"
      ? "bg-gray-800 text-white border-gray-700"
      : "bg-white text-gray-900 border-gray-300";

  const inputBg =
    theme === "dark"
      ? "bg-gray-700 text-white border-gray-600 placeholder-gray-400"
      : "bg-white text-gray-900 border-gray-300";

  return (
    <div className={`p-6 md:p-8 min-h-screen ${pageBg}`}>
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Products</h1>

        <input
          type="text"
          placeholder="Quick search..."
          className={`border rounded px-3 py-2 w-full md:w-80 ${inputBg}`}
          value={ctx.search}
          onChange={(e) => ctx.setSearch(e.target.value)}
        />
      </header>

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters */}
        <aside className="order-2 lg:order-1 lg:col-span-1">
          <div className={`p-4 rounded shadow border ${cardBg}`}>
            <ProductFilters />
          </div>
        </aside>

        {/* Product List */}
        <section className="order-1 lg:order-2 lg:col-span-3">
          <div
            className={`p-4 rounded shadow border mb-4 flex items-center justify-between ${cardBg}`}
          >
            <div className="text-sm opacity-80">
              Showing <strong>{ctx.paginated.length}</strong> of{" "}
              <strong>{ctx.totalItems}</strong> items
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm opacity-80">Per page:</label>
              <select
                className={`border rounded px-2 py-1 ${inputBg}`}
                value={ctx.perPage}
                onChange={(e) => ctx.setPerPage(Number(e.target.value))}
              >
                <option value={6}>6</option>
                <option value={9}>9</option>
                <option value={12}>12</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <ProductList products={ctx.paginated} />

          {/* Pagination */}
          <div className="mt-6">
            <Pagination
              page={ctx.page}
              totalPages={ctx.totalPages}
              onPage={ctx.gotoPage}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
