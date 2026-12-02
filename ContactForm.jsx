import React from "react";
import { useState } from "react";

const initialFormData = {
  fullName: "",
  emailAddress: "",
  message: "",
};

function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setIsSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setIsSubmitted(true);
    setFormData(initialFormData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {isSubmitted && (
        <div className="alert alert-success" role="alert">
          Thank you! Your message has been sent (demo only).
        </div>
      )}

      <div className="mb-3">
        <label htmlFor="fullName" className="form-label">
          Full Name
        </label>

        <input
          id="fullName"
          name="fullName"
          type="text"
          className="form-control"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="emailAddress" className="form-label">
          Email Address
        </label>

        <input
          id="emailAddress"
          name="emailAddress"
          type="email"
          className="form-control"
          value={formData.emailAddress}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="message" className="form-label">
          Message
        </label>

        <textarea
          id="message"
          name="message"
          rows="5"
          className="form-control"
          value={formData.message}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Send Message
      </button>
    </form>
  );
}

export default ContactForm;
