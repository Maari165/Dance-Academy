import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you. Send us a message!</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-container">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Send us a Message</h2>
              {submitted && (
                <div className="success-message">
                  <p>✅ Thank you for reaching out! We'll get back to you shortly.</p>
                </div>
              )}
              {!submitted && (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91-XXXX-XXXX-XX"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please share your message here..."
                      rows="5"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn" disabled={loading}>
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="contact-info">
              <h2>Contact Information</h2>
              
              <div className="info-block">
                <div className="info-icon">📍</div>
                <div className="info-content">
                  <h4>Address</h4>
                  <p>123 Dance Street, Arts District</p>
                  <p>City Center, State 123456</p>
                  <p>India</p>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon">📞</div>
                <div className="info-content">
                  <h4>Phone</h4>
                  <p>Main: +91-XXXX-XXXX-XX</p>
                  <p>Support: +91-XXXX-XXXX-XX</p>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon">📧</div>
                <div className="info-content">
                  <h4>Email</h4>
                  <p>info@narendradance.com</p>
                  <p>support@narendradance.com</p>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon">🕐</div>
                <div className="info-content">
                  <h4>Business Hours</h4>
                  <p>Monday - Friday: 3:00 PM - 10:00 PM</p>
                  <p>Saturday: 10:00 AM - 8:00 PM</p>
                  <p>Sunday: 10:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="social-contact">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="https://facebook.com" className="social-link" rel="noopener noreferrer" target="_blank">📘</a>
                  <a href="https://instagram.com" className="social-link" rel="noopener noreferrer" target="_blank">📷</a>
                  <a href="https://twitter.com" className="social-link" rel="noopener noreferrer" target="_blank">🐦</a>
                  <a href="https://youtube.com" className="social-link" rel="noopener noreferrer" target="_blank">▶️</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2>Find Us On Map</h2>
          <div className="map-container">
            <div className="map-placeholder">
              <p>📍 Located in the heart of the city</p>
              <p>Easy access by public transportation</p>
              <p>Ample parking available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Contact Us Section */}
      <section className="why-contact section-light">
        <div className="container">
          <h2>Why Contact Us?</h2>
          <div className="reasons-grid">
            <div className="reason-card">
              <div className="reason-icon">🎯</div>
              <h3>Class Inquiries</h3>
              <p>Have questions about our classes? We're here to help you find the perfect fit!</p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">🎪</div>
              <h3>Events & Performances</h3>
              <p>Learn about our upcoming shows, competitions, and special events.</p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">💼</div>
              <h3>Corporate Training</h3>
              <p>Interested in group training or corporate dance programs?</p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">🤝</div>
              <h3>Partnerships</h3>
              <p>Looking to collaborate or become a partner? Let's talk!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
