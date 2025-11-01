import React, { useState } from "react";
import "./Filters.css";

const Filters = () => {
  const [showFilters, setShowFilters] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  return (
    <aside className={`filters-section ${isMobile ? "mobile" : ""}`}>
      {/* Header Section */}
      <div className="filters-header">
        <h2>Filters</h2>

        {isMobile ? (
          <div className="mobile-controls">
            <button className="mobile-toggle" onClick={toggleFilters}>
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>

            <select className="mobile-sort">
              <option>Recommended</option>
              <option>Low to High</option>
              <option>High to Low</option>
            </select>
          </div>
        ) : (
          <button className="toggle-btn" onClick={toggleFilters}>
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>
        )}
      </div>

      {/* Filter Content */}
      {showFilters && (
        <div className="filters-content">
          <button className="clear-btn">Clear</button>

          <div className="filter-category">
            <h3>Category</h3>
            <ul>
              <li><label><input type="checkbox" /> Men's Clothing</label></li>
              <li><label><input type="checkbox" /> Women's Clothing</label></li>
              <li><label><input type="checkbox" /> Jewelry</label></li>
              <li><label><input type="checkbox" /> Electronics</label></li>
            </ul>
          </div>

          <div className="filter-price">
            <h3>Price</h3>
            <input type="range" min="0" max="1000" />
            <p>Range: 0 — 1000</p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Filters;