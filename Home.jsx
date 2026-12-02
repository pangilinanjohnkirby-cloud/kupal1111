
import React from "react";
import { Link } from "react-router-dom";
import SectionTitle from "./SectionTitle.jsx";
import FeatureCard from "./FeatureCard.jsx";
import ProductCard from "./ProductCard.jsx";
import TeamCard from "./TeamCard.jsx";

import {
  businessInfo,
  features,
  products,
  teamMembers
} from "./data.js";

import "./hero.css";

function Home() {
  const featuredProducts = products.slice(0, 3);
  const featuredTeam = teamMembers.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center text-white">
        <div className="container text-center py-5">
          <h1 className="display-3 fw-bold">{businessInfo.name}</h1>
          <p className="lead mb-4">{businessInfo.tagline}</p>

          <Link to="/menu" className="btn btn-light btn-lg me-2 mb-2">
            View Menu
          </Link>

          <Link to="/contact" className="btn btn-outline-light btn-lg mb-2">
            Visit Us
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-6">
            <h2 className="fw-bold">Who We Are</h2>
            <p className="text-secondary">
              {businessInfo.description}
            </p>

            <Link to="/about" className="btn btn-primary">
              Learn More
            </Link>
          </div>

          <div className="col-12 col-md-6">
            <img
              src={businessInfo.aboutImageUrl}
              alt="Inside the café"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-5">
        <SectionTitle
          title="What We Do"
          subtitle="Why guests keep coming back"
        />

        <div className="row g-4">
          {features.map((feature) => (
            <div className="col-12 col-md-4" key={feature.id}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container py-5">
        <SectionTitle
          title="Customer Favorites"
          subtitle="Our most loved picks"
        />

        <div className="row g-4">
          {featuredProducts.map((product) => (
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

      {/* Team Section */}
      <section className="container py-5">
        <SectionTitle
          title="Meet the Team"
          subtitle="The people behind your cup"
        />

        <div className="row g-4">
          {featuredTeam.map((member) => (
            <div className="col-12 col-md-6 col-lg-4" key={member.id}>
              <TeamCard
                fullName={member.fullName}
                role={member.role}
                bio={member.bio}
                imageUrl={member.imageUrl}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
