
import React from "react";
import PageHeader from "./PageHeader.jsx";
import SectionTitle from "./SectionTitle.jsx";
import FeatureCard from "./FeatureCard.jsx";
import { businessInfo, companyValues } from "./data.js";

function About() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle={`Serving the community since ${businessInfo.foundedYear}`}
      />

      <section className="container mb-5">
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-6">
            <img
              src={businessInfo.aboutImageUrl}
              alt="Our café"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-12 col-md-6">
            <h2 className="fw-bold">Our Story</h2>

            <p className="text-secondary">
              {businessInfo.description}
            </p>

            <p className="text-secondary">
              What began as a tiny corner shop has grown into a beloved
              neighborhood spot where every cup is made with care.
            </p>
          </div>
        </div>
      </section>

      <section className="container">
        <SectionTitle title="Our Values" />

        <div className="row g-4">
          {companyValues.map((value) => (
            <div className="col-12 col-md-4" key={value.id}>
              <FeatureCard
                icon="⭐"
                title={value.title}
                description={value.description}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default About;

