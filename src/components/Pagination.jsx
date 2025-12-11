// src/components/Pagination.jsx
import React from "react";

export default function Pagination({ page, totalPages, onPage }) {
  const prev = () => onPage(Math.max(1, page - 1));
  const next = () => onPage(Math.min(totalPages, page + 1));

  // show small window of pages
  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="flex items-center justify-center gap-2">
      <button onClick={prev} className="px-3 py-1 border rounded">Prev</button>

      {start > 1 && (
        <>
          <button onClick={() => onPage(1)} className="px-3 py-1 border rounded">1</button>
          {start > 2 && <span className="px-2">…</span>}
        </>
      )}

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPage(p)}
          className={`px-3 py-1 border rounded ${p === page ? "bg-blue-600 text-white" : ""}`}
        >
          {p}
        </button>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="px-2">…</span>}
          <button onClick={() => onPage(totalPages)} className="px-3 py-1 border rounded">
            {totalPages}
          </button>
        </>
      )}

      <button onClick={next} className="px-3 py-1 border rounded">Next</button>
    </div>
  );
}
