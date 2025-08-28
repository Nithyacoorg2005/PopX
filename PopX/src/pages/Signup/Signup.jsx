import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Signup.css';

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/account", { state: formData }); // pass form data
  };

  return (
    <div className="app">
      <div className="card">
        <h2>Create your PopX account</h2>

        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name *"
            required
            onChange={handleChange}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number *"
            required
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address *"
            required
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password *"
            required
            onChange={handleChange}
          />
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            onChange={handleChange}
          />

          <label  className="radio-label">
            Are you an Agency?<span className="required">*</span>
          </label>
          <div className="radio-group">
            <label >
              <input 
                type="radio"
                name="agency"
                value="yes"
                onChange={handleChange}
              />{" "}
              Yes
            </label>
            <label >
              <input
                type="radio"
                name="agency"
                value="no"
                onChange={handleChange}
              />{" "}
              No
            </label>
          </div>

          <button type="submit" className="create-btn">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
