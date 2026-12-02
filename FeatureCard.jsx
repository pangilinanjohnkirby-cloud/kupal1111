
import React from "react";

function FeatureCard({ icon, title, description }) {
  return (
    <div className="card h-100 text-center border-0 shadow-sm">
      <div className="card-body p-4">
        <div className="display-4 mb-3" aria-hidden="true">
          {icon}
        </div>

        <h5 className="card-title">{title}</h5>

        <p className="card-text text-secondary">{description}</p>
      </div>
    </div>
  );
}

export default FeatureCard;
