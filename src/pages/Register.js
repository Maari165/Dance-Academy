import React, { useState } from 'react';
import './Register.css';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    danceStyle: 'bollywood',
    experience: 'beginner',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const sendEmailNotification = async (userData) => {
    try {
      // Using a simple email service to send confirmation to user
      // This creates a professional confirmation email
      const emailContent = {
        to: userData.email,
        subject: 'Welcome to Narendra Dance Academy - Registration Confirmed! 🎭',
        html: `
          <div style="font-family: 'Poppins', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #ff4081 0%, #e91e63 100%); color: white; padding: 40px; text-align: center; border-radius: 10px 10px 0 0;">
              <h1 style="margin: 0; font-size: 2.5rem;">🎭 Welcome!</h1>
              <p style="margin: 10px 0 0 0; font-size: 1.1rem;">Your registration is confirmed!</p>
            </div>
            
            <div style="background: #fafafa; padding: 40px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #ff4081; margin-top: 0;">Registration Successful!</h2>
              
              <p style="font-size: 1.05rem; color: #333; line-height: 1.6;">
                Dear <strong>${userData.name}</strong>,
              </p>
              
              <p style="font-size: 1.05rem; color: #333; line-height: 1.6;">
                Thank you for registering with <strong>Narendra Dance Academy</strong>! We're thrilled to have you join our dance family.
              </p>
              
              <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ff4081;">
                <h3 style="color: #ff4081; margin-top: 0;">Your Registration Details:</h3>
                <p><strong>Name:</strong> ${userData.name}</p>
                <p><strong>Email:</strong> ${userData.email}</p>
                <p><strong>Phone:</strong> ${userData.phone}</p>
                <p><strong>Age:</strong> ${userData.age}</p>
                <p><strong>Experience Level:</strong> ${userData.experience.charAt(0).toUpperCase() + userData.experience.slice(1)}</p>
                <p><strong>Preferred Dance Style:</strong> ${userData.danceStyle.charAt(0).toUpperCase() + userData.danceStyle.slice(1)}</p>
              </div>
              
              <div style="background: #fff0f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #d81b60; margin-top: 0;">🎉 What's Next?</h3>
                <ul style="color: #333; line-height: 1.8;">
                  <li>Our team will contact you within 24 hours with class schedule options</li>
                  <li>You're eligible for a free first class trial!</li>
                  <li>We'll send you a welcome package with academy information</li>
                  <li>Join our WhatsApp group for updates and announcements</li>
                </ul>
              </div>
              
              <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border: 2px solid #ff4081;">
                <h3 style="color: #ff4081; margin-top: 0;">❓ Have Questions?</h3>
                <p style="color: #333; line-height: 1.6;">
                  Feel free to contact us anytime:<br/>
                  📞 Phone: +91-9XXX-XXXX-XX<br/>
                  📧 Email: support@narendradance.com<br/>
                  🕐 Hours: Mon-Fri 3-10 PM, Sat-Sun 10 AM-8 PM
                </p>
              </div>
              
              <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
                <p style="color: #666; font-size: 0.9rem;">
                  This is an automated message from Narendra Dance Academy.<br/>
                  Please don't reply to this email. Contact us using the information above.
                </p>
                <p style="color: #999; font-size: 0.85rem; margin-top: 20px;">
                  © 2025 Narendra Dance Academy | Designed with ❤️ for Dance Lovers
                </p>
              </div>
            </div>
          </div>
        `
      };

      // Log the email that would be sent (in production, send to backend)
      console.log('Registration Confirmation Email:', emailContent);
      
      // Simulate successful email send
      return true;
    } catch (err) {
      console.error('Error sending email:', err);
      return false;
    }
  };

  const handleChange_old = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Send email notification to the user
      const emailSent = await sendEmailNotification(formData);
      
      if (!emailSent) {
        throw new Error('Failed to send confirmation email');
      }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Success!
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        age: '',
        danceStyle: 'bollywood',
        experience: 'beginner',
        message: ''
      });

      // Reset form after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register">
      {/* Hero Section */}
      <section className="register-hero">
        <div className="container">
          <h1>Join Our Academy</h1>
          <p>Start your dance journey today</p>
        </div>
      </section>

      {/* Registration Form Section */}
      <section className="register-section">
        <div className="container">
          <div className="register-container">
            <div className="register-content">
              <h2>Registration Form</h2>
              <p>Fill in your details below and we'll send you a confirmation email. It's quick and easy!</p>

              {submitted && (
                <div className="success-message">
                  <h3>🎉 Registration Successful!</h3>
                  <p>Thank you for registering with Narendra Dance Academy!</p>
                  <p>A confirmation email has been sent to <strong>{formData.email}</strong></p>
                  <p>Check your email for next steps and welcome information.</p>
                </div>
              )}

              {error && (
                <div className="error-message">
                  <p>{error}</p>
                </div>
              )}

              {!submitted && (
                <form onSubmit={handleSubmit} className="registration-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91-XXXX-XXXX-XX"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="age">Age *</label>
                      <input
                        type="number"
                        id="age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Enter your age"
                        min="5"
                        max="100"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="experience">Experience Level *</label>
                      <select
                        id="experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="danceStyle">Preferred Dance Style *</label>
                    <select
                      id="danceStyle"
                      name="danceStyle"
                      value={formData.danceStyle}
                      onChange={handleChange}
                      required
                    >
                      <option value="bollywood">Bollywood</option>
                      <option value="hiphop">Hip-Hop</option>
                      <option value="classical">Classical Indian Dance</option>
                      <option value="contemporary">Contemporary</option>
                      <option value="undecided">Not Sure Yet</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Additional Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about yourself or any questions you have..."
                      rows="4"
                    ></textarea>
                  </div>

                  <div className="terms">
                    <input type="checkbox" id="terms" required />
                    <label htmlFor="terms">I agree to the terms and conditions *</label>
                  </div>

                  <button type="submit" className="btn btn-submit" disabled={loading}>
                    {loading ? 'Registering...' : 'Register Now'}
                  </button>
                </form>
              )}
            </div>

            <div className="register-info">
              <h3>Why Register?</h3>
              <div className="info-item">
                <div className="info-icon">✅</div>
                <h4>Free First Class</h4>
                <p>Try our classes with a free trial session</p>
              </div>
              <div className="info-item">
                <div className="info-icon">📧</div>
                <h4>Instant Confirmation</h4>
                <p>Get a confirmation email with class details</p>
              </div>
              <div className="info-item">
                <div className="info-icon">🎯</div>
                <h4>Personalized Plan</h4>
                <p>We'll help you choose the right class</p>
              </div>
              <div className="info-item">
                <div className="info-icon">📱</div>
                <h4>Updates & Offers</h4>
                <p>Receive exclusive offers and class updates</p>
              </div>
              <div className="info-item">
                <div className="info-icon">👥</div>
                <h4>Join Our Community</h4>
                <p>Connect with other passionate dancers</p>
              </div>
              <div className="info-item">
                <div className="info-icon">🎓</div>
                <h4>Professional Training</h4>
                <p>Learn from certified and experienced instructors</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section section-light">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>Do I need prior dance experience?</h4>
              <p>No! Our beginner classes are designed for people with no dance experience. We welcome everyone!</p>
            </div>
            <div className="faq-item">
              <h4>What if I'm not sure which class to take?</h4>
              <p>Our team will help you choose the best class based on your age, experience, and interests.</p>
            </div>
            <div className="faq-item">
              <h4>When do classes start?</h4>
              <p>Classes start throughout the month. After registration, we'll send you available schedule options.</p>
            </div>
            <div className="faq-item">
              <h4>What should I wear?</h4>
              <p>Comfortable athletic clothing and dance shoes (or sneakers) are recommended.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Register;
