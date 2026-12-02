import React from "react";
import PageHeader from "./PageHeader.jsx";
import ContactForm from "./ContactForm.jsx";
import { contactDetails } from "./data.js";

function Contact() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you"
      />

      <section className="container">
        <div className="row g-5">
          <div className="col-12 col-md-6">
            <ContactForm />
          </div>

          <div className="col-12 col-md-6">
            <h4>Find Us</h4>

            <p className="mb-1">
              <strong>Address:</strong> {contactDetails.address}
            </p>

            <p className="mb-1">
              <strong>Phone:</strong> {contactDetails.phone}
            </p>

            <p className="mb-1">
              <strong>Email:</strong> {contactDetails.email}
            </p>

            <p>
              <strong>Hours:</strong> {contactDetails.openingHours}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
