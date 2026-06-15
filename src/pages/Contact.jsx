import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field once user types
    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) {
      errors.subject = 'Subject is required';
    }
    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters long';
    }
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1200);
  };

  return (
    <div className="contact-page">
      {/* Banner */}
      <section className="contact-banner">
        <div className="container">
          <span className="banner-subtitle">Get In Touch</span>
          <h1 className="banner-title">Contact Titan Support</h1>
          <p className="banner-description">
            Have a question about our collections, orders, or servicing? Our dedicated support team is here to assist you.
          </p>
        </div>
      </section>

      {/* Contact Content Section */}
      <section className="contact-section">
        <div className="container grid-2">
          {/* Column 1: Info */}
          <div className="contact-info-column">
            <h2>Our Headquarters</h2>
            <p className="info-lead">
              Visit our customer experience centers or contact us through our official support lines.
            </p>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <div className="info-text">
                <h3>Corporate Address</h3>
                <p>Titan Company Limited, Integrity, No. 193, Veerasandra, Electronics City, Bengaluru - 560100, Karnataka, India.</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
              </div>
              <div className="info-text">
                <h3>Customer Support Hotline</h3>
                <p>1800-266-0123 (Toll Free)</p>
                <p>Mon - Sat, 10:00 AM to 7:00 PM IST</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div className="info-text">
                <h3>Support Email</h3>
                <p>customercare@titan.co.in</p>
              </div>
            </div>
          </div>

          {/* Column 2: Form */}
          <div className="contact-form-column">
            <h2>Send Us a Message</h2>
            <p className="form-lead">Feel free to message us using the form below. We will get back to you within 24 business hours.</p>

            {submitSuccess && (
              <div className="alert alert-success" role="alert">
                <svg className="alert-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div>
                  <strong>Thank you!</strong> Your message has been sent successfully. We will contact you soon.
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Name Field */}
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
                  placeholder="John Doe"
                  required
                />
                {formErrors.name && <span className="invalid-feedback">{formErrors.name}</span>}
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                  placeholder="johndoe@example.com"
                  required
                />
                {formErrors.email && <span className="invalid-feedback">{formErrors.email}</span>}
              </div>

              {/* Subject Field */}
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`form-control ${formErrors.subject ? 'is-invalid' : ''}`}
                  placeholder="Order Inquiry / Product Assistance"
                  required
                />
                {formErrors.subject && <span className="invalid-feedback">{formErrors.subject}</span>}
              </div>

              {/* Message Field */}
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={`form-control ${formErrors.message ? 'is-invalid' : ''}`}
                  placeholder="Please describe your query in detail..."
                  required
                ></textarea>
                {formErrors.message && <span className="invalid-feedback">{formErrors.message}</span>}
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn btn-primary btn-block btn-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending Message...' : 'Submit Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
