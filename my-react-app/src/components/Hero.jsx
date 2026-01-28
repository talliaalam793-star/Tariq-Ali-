import React from 'react';
import './Hero.css'; // assuming you have a Hero.css file

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <h1>Hello, I'm <span>Tariq Ali Ghunio</span></h1>
          
          <p className="hero-subtitle">
            Senior Accountant with over 15 years of professional experience
          </p>
          
          <p className="hero-description">
            Dedicated and detail-oriented accounting professional specializing in financial management, 
            store operations, and public sector procurement. Experienced in government and private sector 
            accounting roles with a strong background in QuickBooks, financial reporting, and compliance 
            with Balochistan Public Procurement Rules. Father's Name: <strong>Mohammad Alam</strong>.
          </p>

          <div className="hero-buttons">
            <a href="#contact-form" className="btn-primary">
              Get In Touch
            </a>
            <a href="mailto:tariqalighunio@gmail.com" className="btn-secondary">
              tariqalighunio@gmail.com
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src="/father.png" alt="Tariq Ali Ghunio" className="profile-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;