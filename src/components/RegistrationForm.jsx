import { useState } from "react";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setSuccess(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      formData.name.trim() === "" ||
      formData.email.trim() === "" ||
      formData.phone.trim() === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (!formData.email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }

    if (formData.phone.length < 10) {
      alert("Please enter a valid phone number.");
      return;
    }

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
    });
  };

  return (
    <section className="registration section" id="register">
      <div className="registration-content">
        <p className="section-label">
          JOIN THE WEBINAR
        </p>

        <h2>Reserve Your Spot Today</h2>

        <p>
          Fill out the form and secure your place in our
          AI for Beginners live webinar.
        </p>

        {success && (
          <div className="success-message">
            Registration Successful!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="primary-button"
          >
            Register Now
          </button>
        </form>
      </div>
    </section>
  );
}

export default RegistrationForm;