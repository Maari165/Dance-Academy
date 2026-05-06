import React from 'react';
import { Link } from 'react-router-dom';
import './Classes.css';

function Classes() {
  const classes = [
    {
      id: 1,
      name: 'Beginner Hip-Hop',
      level: 'Beginner',
      duration: '60 mins',
      schedule: 'Mon, Wed, Fri - 6:00 PM',
      price: '$50/month',
      instructor: 'Raj Patel',
      icon: '🎤',
      description: 'Learn basic hip-hop moves and fundamental techniques.',
      ageGroup: '8-12 years'
    },
    {
      id: 2,
      name: 'Bollywood Dance',
      level: 'Intermediate',
      duration: '60 mins',
      schedule: 'Tue, Thu - 7:00 PM',
      price: '$60/month',
      instructor: 'Anjali Sharma',
      icon: '🎬',
      description: 'Master the vibrant moves of Bollywood choreography.',
      ageGroup: '10-16 years'
    },
    {
      id: 3,
      name: 'Classical Indian Dance',
      level: 'Beginner',
      duration: '90 mins',
      schedule: 'Sat - 10:00 AM',
      price: '$70/month',
      instructor: 'Srishti Verma',
      icon: '🎻',
      description: 'Learn the elegance and grace of classical Indian dance.',
      ageGroup: '12+ years'
    },
    {
      id: 4,
      name: 'Contemporary Dance',
      level: 'Intermediate',
      duration: '60 mins',
      schedule: 'Mon, Wed - 5:00 PM',
      price: '$65/month',
      instructor: 'Narendra Kumar',
      icon: '✨',
      description: 'Explore modern contemporary dance expressions.',
      ageGroup: '13+ years'
    },
    {
      id: 5,
      name: 'Advanced Hip-Hop',
      level: 'Advanced',
      duration: '75 mins',
      schedule: 'Sat - 4:00 PM',
      price: '$80/month',
      instructor: 'Raj Patel',
      icon: '🎤',
      description: 'Advanced techniques and freestyle choreography.',
      ageGroup: '16+ years'
    },
    {
      id: 6,
      name: 'Kids Dance Group',
      level: 'Beginner',
      duration: '45 mins',
      schedule: 'Sat, Sun - 2:00 PM',
      price: '$40/month',
      instructor: 'Anjali Sharma',
      icon: '💃',
      description: 'Fun and engaging dance classes for kids.',
      ageGroup: '5-10 years'
    }
  ];

  return (
    <div className="classes">
      {/* Hero Section */}
      <section className="classes-hero">
        <div className="container">
          <h1>Our Dance Classes</h1>
          <p>Find the perfect class for your dance journey</p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <div className="container">
          <div className="filter-buttons">
            <button className="filter-btn active">All Classes</button>
            <button className="filter-btn">Beginner</button>
            <button className="filter-btn">Intermediate</button>
            <button className="filter-btn">Advanced</button>
          </div>
        </div>
      </section>

      {/* Classes Grid */}
      <section className="classes-grid-section">
        <div className="container">
          <div className="classes-grid">
            {classes.map((cls) => (
              <div key={cls.id} className="class-card">
                <div className="class-header">
                  <div className="class-icon">{cls.icon}</div>
                  <span className="level-badge">{cls.level}</span>
                </div>
                <h3>{cls.name}</h3>
                <p className="description">{cls.description}</p>
                
                <div className="class-details">
                  <div className="detail">
                    <span className="label">Age Group:</span>
                    <span className="value">{cls.ageGroup}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Duration:</span>
                    <span className="value">{cls.duration}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Schedule:</span>
                    <span className="value">{cls.schedule}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Instructor:</span>
                    <span className="value">{cls.instructor}</span>
                  </div>
                  <div className="detail price">
                    <span className="label">Price:</span>
                    <span className="value price-tag">{cls.price}</span>
                  </div>
                </div>
                
                <Link to="/register" className="btn btn-class">Enroll Now</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Classes Section */}
      <section className="why-classes section-light">
        <div className="container">
          <h2>Why Take Classes With Us?</h2>
          <div className="benefits-grid">
            <div className="benefit">
              <div className="benefit-icon">👨‍🏫</div>
              <h3>Expert Instructors</h3>
              <p>Learn from professionally trained and certified instructors with years of experience.</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">👥</div>
              <h3>Small Batch Sizes</h3>
              <p>Maximum 15 students per class for personalized attention and better learning.</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">🎯</div>
              <h3>Structured Learning</h3>
              <p>Progression from beginner to advanced with clear milestones and certificates.</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">🎪</div>
              <h3>Performance Opportunities</h3>
              <p>Showcase your talent at our regular performances and competitions.</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">🏆</div>
              <h3>State-of-the-Art Facility</h3>
              <p>Train in our modern studio with professional mirrors, sound system, and AC.</p>
            </div>
            <div className="benefit">
              <div className="benefit-icon">🎵</div>
              <h3>Music & Choreography</h3>
              <p>Learn with contemporary music, custom choreography, and latest dance trends.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-classes section-dark">
        <div className="container">
          <h2>Ready to Join a Class?</h2>
          <p>Select your class and start your journey towards becoming an accomplished dancer!</p>
          <Link to="/register" className="btn">Enroll Today</Link>
        </div>
      </section>
    </div>
  );
}

export default Classes;
