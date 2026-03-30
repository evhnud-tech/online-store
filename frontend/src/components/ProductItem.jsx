import React from 'react';

export default function ProductItem({ product, onEdit, onDelete }) {
  return (
    <div className="productRow">
      <div className="productMain">
        <span className="productMain__id">#{product.id}</span>
        <span className="productMain__name">{product.name}</span>
        <span className="productMain__category">{product.category}</span>
        <span className="productMain__price">{product.price} ₽</span>
        <span className="productMain__stock">Наличие: {product.stock}</span>
      </div>
      <div className="productActions">
        {onEdit && (
          <button className="btn" onClick={() => onEdit(product)}>
            ✎
          </button>
        )}
        {onDelete && (
          <button className="btn btn--danger" onClick={() => onDelete(product.id)}>
            🗑
          </button>
        )}
      </div>
    </div>
  );
}