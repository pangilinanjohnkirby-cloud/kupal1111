
import React from "react";
import { Link } from "react-router-dom";
import {
  businessInfo,
  contactDetails,
  navLinks
} from "./data.js";

function Footer() {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <h5>{businessInfo.name}</h5>
            <p className="text-secondary">
              {businessInfo.tagline}
            </p>
          </div>

          <div className="col-6 col-md-4">
            <h6>Quick Links</h6>
            <ul className="list-unstyled">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    className="link-light text-decoration-none"
                    to={link.path}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-4">
            <h6>Visit Us</h6>
            <p className="mb-1">{contactDetails.address}</p>
            <p className="mb-1">{contactDetails.phone}</p>
            <p className="mb-1">{contactDetails.email}</p>
            <p className="mb-0">{contactDetails.openingHours}</p>
          </div>
        </div>

        <hr className="border-secondary" />

        <p className="text-center text-secondary mb-0">
          © {new Date().getFullYear()} {businessInfo.name}.
          Redesign concept for educational purposes.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
