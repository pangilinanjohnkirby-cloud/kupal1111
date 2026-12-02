
import React from "react";
import "./cards.css";

function ProductCard({ name, category, price, description, imageUrl }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={imageUrl}
        className="card-img-top card-img-fixed"
        alt={name}
      />

      <div className="card-body d-flex flex-column">
        <span className="badge bg-secondary align-self-start mb-2">
          {category}
        </span>

        <h5 className="card-title">{name}</h5>

        <p className="card-text text-secondary flex-grow-1">
          {description}
        </p>

        <p className="fw-bold fs-5 mb-0">
          ₱{Number(price).toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;
