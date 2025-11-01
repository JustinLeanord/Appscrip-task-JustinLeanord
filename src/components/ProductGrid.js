import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import "./ProductGrid.css";

const ProductGrid = ({ filter }) => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setFiltered(res.data);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  useEffect(() => {
    let newList = [...products];

    if (filter.category) {
      newList = newList.filter(
        (item) => item.category.toLowerCase() === filter.category.toLowerCase()
      );
    }

    if (filter.maxPrice) {
      newList = newList.filter((item) => item.price <= filter.maxPrice);
    }

    setFiltered(newList);
  }, [filter, products]);

  return (
    <div className="product-grid">
      {filtered.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};

export default ProductGrid;