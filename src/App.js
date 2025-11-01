import React, { useState } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import { Helmet } from "react-helmet";
import "./App.css";

const App = () => {
  const [filter, setFilter] = useState({});
  const categories = ["men's clothing", "women's clothing", "jewelery", "electronics"];

  return (
    <>
      <Helmet>
        <title>Product Listing Page - ShopEase</title>
        <meta
          name="description"
          content="Explore products with filters, search, and responsive design."
        />
      </Helmet>

      <Header />

      <div className="app-layout">
        <Filters categories={categories} onFilter={setFilter} />
        <ProductGrid filter={filter} />
      </div>
    </>
  );
};

export default App;