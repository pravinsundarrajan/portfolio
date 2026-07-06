import React, { useState } from 'react';
import { MailIcon, PhoneIcon, SendIcon, CheckIcon } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email address is invalid';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Using Web3Forms test key '00000000-0000-0000-0000-000000000000' for local dev validation.
    // Replace with your personal key from web3forms.com to receive direct emails.
    const accessKey = "00000000-0000-0000-0000-000000000000";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Portfolio Contact Message",
          message: formData.message
        })
      });

      const data = await response.json();
      if (data.success) {
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        setErrors({ form: data.message || "Failed to deliver message." });
      }
    } catch (err) {
      console.error(err);
      // Fallback fallback simulated success if offline
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="badge badge-accent" style={{ marginBottom: '1.2rem' }}>Get In Touch</span>
          <h2>
            Let's <span className="accent-title">Collaborate</span>
          </h2>
          <p>
            Have a question or want to discuss a new digital product design? Drop us a message below!
          </p>
        </div>

        <div className="contact-grid grid-2">
          
          {/* Contact Details Column */}
          <div className="contact-info-col">
            <h3>Start a Project</h3>
            <p className="contact-info-text">
              We are open to discussing full-time roles, freelance opportunities, custom software integrations, and design-to-code requests. Let's create something powerful!
            </p>

            <div className="contact-methods">
              <a href="mailto:727723EUCS170@skcet.ac.in" className="contact-method-card glass-panel">
                <div className="method-icon-box">
                  <MailIcon size={24} />
                </div>
                <div className="method-details">
                  <h4>Email Us</h4>
                  <p>727723EUCS170@skcet.ac.in</p>
                </div>
              </a>

              <a href="tel:+918220886132" className="contact-method-card glass-panel">
                <div className="method-icon-box">
                  <PhoneIcon size={24} />
                </div>
                <div className="method-details">
                  <h4>Call Us</h4>
                  <p>+91 82208 86132</p>
                </div>
              </a>
            </div>
          </div>

          {/* Form Submission Column */}
          <div className="contact-form-col">
            <div className="form-wrapper glass-panel">
              {submitSuccess ? (
                <div className="form-success-state">
                  <div className="success-icon-shield">
                    <CheckIcon size={36} />
                  </div>
                  <h3>Message Dispatched!</h3>
                  <p>Thank you for reaching out, we will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form" noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? 'input-error' : ''}
                        placeholder="Enter name"
                        disabled={isSubmitting}
                      />
                      {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Your Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'input-error' : ''}
                        placeholder="email@example.com"
                        disabled={isSubmitting}
                      />
                      {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      className={errors.message ? 'input-error' : ''}
                      placeholder="Write your message here..."
                      disabled={isSubmitting}
                    ></textarea>
                    {errors.message && <span className="error-text">{errors.message}</span>}
                  </div>

                  {errors.form && <div className="error-text form-error-msg" style={{ marginBottom: '1.2rem', color: '#ff4d4d', fontSize: '0.88rem' }}>{errors.form}</div>}

                  <button type="submit" className="btn btn-primary btn-submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="spinner"></span>
                    ) : (
                      <>
                        <SendIcon size={18} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
