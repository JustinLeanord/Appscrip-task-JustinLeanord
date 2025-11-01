import React from 'react';
import ProductCard from './ProductCard.js';

export default function ProductGrid({ products = [], page, setPage, totalPages }) {
  return (
    <div className="grid-wrap">
      {products.length === 0 ? (
        <div className="status muted">No products match your filters.</div>
      ) : (
        <div className="product-grid" role="list">
          {products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      <div className="pagination">
        <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page <= 1}>Prev</button>
        <div className="page-info">Page {page} of {totalPages}</div>
        <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page >= totalPages}>Next</button>
      </div>
    </div>
  );
}
