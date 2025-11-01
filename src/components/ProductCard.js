import React from 'react';
import { 
  HeartIcon, 
} from "@heroicons/react/24/outline";

import "./ProductCard.css"

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>₹{product.price}</p>
      <p>⭐ {product.rating?.rate}</p>
      <div className="button-group">
        <h2>Sign.in Create an acccount to see pricing</h2>
        <HeartIcon className="icon" />
      </div>
    </div>
  );
};

export default ProductCard;