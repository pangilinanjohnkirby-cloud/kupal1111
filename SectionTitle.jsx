
import React from "react";

function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-5">
      <h2 className="fw-bold">{title}</h2>

      {subtitle && (
        <p className="text-secondary mb-0">{subtitle}</p>
      )}
    </div>
  );
}

export default SectionTitle;
