import React from "react";
function PageHeader({ title, subtitle }) {
  return (
    <header className="bg-light py-5 mb-5 border-bottom">
      <div className="container text-center">
        <h1 className="display-5 fw-bold">{title}</h1>
        {subtitle && (
          <p className="lead text-secondary mb-0">{subtitle}</p>
        )}
      </div>
    </header>
  );
}

export default PageHeader;
