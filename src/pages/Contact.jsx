import React from 'react';
import './ContactPage.css';

const Contact = () => {
  return (
    <div className="contact-page-wrapper">
      
      {/* Background Decorative Shapes */}
      <div className="decor-container">
         <div className="decor-shape shape-top"></div>
         <div className="decor-shape shape-bottom"></div>
      </div>

      {/* Main Container */}
      <div className="main-card">
        
        {/* Left Section - Image & Info Card */}
        <div className="left-section">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80"
            alt="Office workspace"
            className="office-image"
          />

          {/* Floating Contact Info Card */}
          <div className="info-card">
            
            {/* Location */}
            <div className="info-item">
              <div className="icon-wrapper">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="info-content">
                <h3>Location</h3>
                <div className="placeholder-line short"></div>
                <div className="placeholder-line long"></div>
              </div>
            </div>

            {/* Phone */}
            <div className="info-item">
              <div className="icon-wrapper">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.036 11.036 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <div className="info-content">
                <h3>Phone</h3>
                <div className="placeholder-line short"></div>
                <div className="placeholder-line medium"></div>
              </div>
            </div>

            {/* Hours */}
            <div className="info-item">
              <div className="icon-wrapper">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="info-content">
                <h3>Hours</h3>
                <div className="placeholder-line medium"></div>
                <div className="placeholder-line long"></div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Section - Form */}
        <div className="right-section">
          
          <div className="jet-badge">
            <span>Jet<br/><small>formbuilder</small></span>
          </div>

          <h2>Contact Form</h2>

          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input type="text" id="fullName" />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" />
            </div>

            <div className="form-group">
              <label htmlFor="message">Comment or message</label>
              <textarea id="message" rows="3"></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Submit
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;