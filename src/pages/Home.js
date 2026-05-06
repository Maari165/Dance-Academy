import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Dance with Passion, Grace & Rhythm</h1>
          <p>Explore your artistic expression through professional dance training</p>
          <Link to="/register" className="btn">Start Your Journey Today</Link>
        </div>
        <div className="hero-image">
          <div className="dance-icon">🎭</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section-light">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💃</div>
              <h3>Professional Instructors</h3>
              <p>Learn from experienced dancers with years of professional expertise in various dance forms.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Multiple Styles</h3>
              <p>From classical to contemporary, hip-hop to Bollywood - explore diverse dance styles.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Career Opportunities</h3>
              <p>Build a successful dance career with guidance from industry professionals.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Community</h3>
              <p>Join a vibrant community of dance enthusiasts and perform on prestigious platforms.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎪</div>
              <h3>Performances</h3>
              <p>Showcase your talent through our annual performances and competitions.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⏰</div>
              <h3>Flexible Schedules</h3>
              <p>Choose from morning, evening, and weekend classes that fit your lifestyle.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Classes Preview Section */}
      <section className="classes-preview">
        <div className="container">
          <h2>Our Dance Styles</h2>
          <div className="styles-grid">
            <div className="style-card">
              <div className="style-image">🎬</div>
              <h3>Bollywood</h3>
              <p>Learn the vibrant and expressive style of Bollywood dance</p>
            </div>
            <div className="style-card">
              <div className="style-image">🎤</div>
              <h3>Hip-Hop</h3>
              <p>Master modern hip-hop moves and freestyle techniques</p>
            </div>
            <div className="style-card">
              <div className="style-image">🎻</div>
              <h3>Classical</h3>
              <p>Discover the grace and elegance of classical Indian dance</p>
            </div>
            <div className="style-card">
              <div className="style-image">✨</div>
              <h3>Contemporary</h3>
              <p>Explore contemporary dance and artistic expression</p>
            </div>
          </div>
          <div className="center-btn">
            <Link to="/classes" className="btn btn-secondary">View All Classes</Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials section-light">
        <div className="container">
          <h2>Student Success Stories</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"The instructors at Narendra Dance Academy are amazing! I've improved so much in just 3 months."</p>
              <h4>- Priya M.</h4>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Best decision ever! I found my passion for dance and made wonderful friends here."</p>
              <h4>- Arjun K.</h4>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Professional training at affordable prices. Highly recommended for anyone interested in dance."</p>
              <h4>- Zara P.</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta section-dark">
        <div className="container">
          <h2>Ready to Dance?</h2>
          <p>Join hundreds of students who are already living their dance dreams</p>
          <Link to="/register" className="btn">Register Now - It's Free!</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
