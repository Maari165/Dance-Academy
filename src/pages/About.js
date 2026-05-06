import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

function About() {
  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About Narendra Dance Academy</h1>
          <p>Inspiring dancers for over a decade</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="story section-light">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <h2>Our Story</h2>
              <p>
                Founded in 2015, Narendra Dance Academy began with a simple vision: to create a space where passion for dance could flourish and transform lives through artistic expression. What started as a small studio with just 10 students has now grown into a thriving community of over 500 dancers.
              </p>
              <p>
                Our journey has been marked by countless success stories - from first-time dancers discovering their talent to professional performers gracing major stages. We've been honored to train dancers who have performed at national and international platforms.
              </p>
              <p>
                Today, we stand as one of the most trusted dance academies in the region, committed to nurturing talent, building confidence, and creating unforgettable experiences through the art of dance.
              </p>
            </div>
            <div className="story-image">
              <img 
                src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCADIAMgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWm5ybnJ2eoqOkpaanqKmqsrO0tba2uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlbaWmJmaoqOkpaanqKmqsrO0tba2uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/2Q==" 
                alt="Narendra - Founder" 
                className="founder-photo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mv-card">
              <h3>Our Mission</h3>
              <p>
                To empower individuals through dance education, fostering creativity, confidence, and cultural appreciation while maintaining the highest standards of training and excellence.
              </p>
              <div className="icon">🎯</div>
            </div>
            <div className="mv-card">
              <h3>Our Vision</h3>
              <p>
                To be a leading dance academy known for producing talented, confident dancers who inspire others and contribute to the cultural enrichment of society.
              </p>
              <div className="icon">✨</div>
            </div>
            <div className="mv-card">
              <h3>Our Values</h3>
              <p>
                Excellence, Passion, Integrity, Community, and Growth. We believe in nurturing not just dancers, but human beings with strong values and character.
              </p>
              <div className="icon">❤️</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team section-light">
        <div className="container">
          <h2>Meet Our Instructors</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image">👨‍🏫</div>
              <h3>Narendra Kumar</h3>
              <p className="role">Founder & Principal Instructor</p>
              <p className="bio">With 20+ years of experience in classical and contemporary dance, Narendra leads our academy with vision and expertise.</p>
            </div>
            <div className="team-member">
              <div className="member-image">👩‍🏫</div>
              <h3>Anjali Sharma</h3>
              <p className="role">Bollywood Specialist</p>
              <p className="bio">Expert in Bollywood choreography with performances at major film events and award ceremonies.</p>
            </div>
            <div className="team-member">
              <div className="member-image">👨‍🎓</div>
              <h3>Raj Patel</h3>
              <p className="role">Hip-Hop & Contemporary Coach</p>
              <p className="bio">International hip-hop champion bringing modern energy and technique to our contemporary classes.</p>
            </div>
            <div className="team-member">
              <div className="member-image">👩‍🎓</div>
              <h3>Srishti Verma</h3>
              <p className="role">Classical Dance Instructor</p>
              <p className="bio">Trained in Kathak and Bharatanatyam, Srishti specializes in teaching classical Indian dance forms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="achievements">
        <div className="container">
          <h2>Our Achievements</h2>
          <div className="achievements-grid">
            <div className="achievement">
              <h3>500+</h3>
              <p>Students Trained</p>
            </div>
            <div className="achievement">
              <h3>50+</h3>
              <p>Professional Performances</p>
            </div>
            <div className="achievement">
              <h3>20+</h3>
              <p>Awards Won</p>
            </div>
            <div className="achievement">
              <h3>10+</h3>
              <p>Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-about section-dark">
        <div className="container">
          <h2>Join Our Dance Family</h2>
          <p>Experience the magic of dance with us. Start your journey today!</p>
          <Link to="/register" className="btn">Begin Your Dance Journey</Link>
        </div>
      </section>
    </div>
  );
}

export default About;
