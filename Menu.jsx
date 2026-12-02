import React from "react";
import { useState } from "react";
import PageHeader from "./PageHeader.jsx";
import ProductCard from "./ProductCard.jsx";
import { products, productCategories } from "./data.js";

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <>
      <PageHeader
        title="Our Menu"
        subtitle="Made fresh, served with a smile"
      />

      <section className="container">
        {/* Category Filter */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
          {productCategories.map((category) => (
            <button
              key={category}
              type="button"
              className={`btn ${
                selectedCategory === category
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Cards */}
        <div className="row g-4">
          {visibleProducts.map((product) => (
            <div className="col-12 col-md-6 col-lg-4" key={product.id}>
              <ProductCard
                name={product.name}
                category={product.category}
                price={product.price}
                description={product.description}
                imageUrl={product.imageUrl}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Menu;
