import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending...');

    emailjs.send(
      'service_54ukyhe',
      'template_9gw5a7f',
      formData,
      '5S1vj8tX-LcYTgOfO'
    )
    .then(() => {
      setStatus('Message sent successfully! I\'ll reply soon 👋');
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    }, (error) => {
      setStatus('Failed to send. Please try again.');
      console.log(error);
    });
  };

  return (
    <section className="contact-section" id="contact-form">
      <div className="contact-container">
        <p className="section-subtitle">— Get In Touch —</p>

        <div className="contact-grid">
          <div className="contact-info-side">
            <h2>Let's discuss your Project</h2>
            <p className="info-desc">Feel free to reach out through any of these channels.</p>

            <div className="info-cards">
              <div className="info-card">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Address</strong>
                  <p>MOQ NO. 01 URAK ROAD NEAR IQRA GATE QUETTA CANTT BALOCHISTAN PAKISTAN</p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">📧</span>
                <div>
                  <strong>Email</strong>
                  <a href="mailto:tariqalighunio@gmail.com">tariqalighunio@gmail.com</a>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">📞</span>
                <div>
                  <strong>Phone</strong>
                  <a href="tel:+923337334140">+92 333-7334140</a>
                </div>
              </div>
            </div>

            <div className="social-icons">
              <a href="https://www.facebook.com/TARIQALIGHUNIO" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385h-3.047v-3.469h3.047v-2.638c0-3.001 1.784-4.662 4.522-4.662 1.314 0 2.686.235 2.686.235v2.953h-1.512c-1.491 0-1.956.925-1.956 1.874v2.238h3.328l-.532 3.469h-2.796v8.385c5.737-.9 10.125-5.864 10.125-11.854z"/>
                </svg>
              </a>

              <a href="https://www.instagram.com/tariq_ali_ghunio/" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.069-3.258-.149-4.771-1.699-4.919-4.919-.058-1.265-.069-1.645-.069-4.849 0-3.205.012-3.584.069-4.849.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.073 4.948.073 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44 0 .795.645 1.44 1.441 1.44.796 0 1.441-.645 1.441-1.44 0-.795-.645-1.44-1.441-1.44z"/>
                </svg>
              </a>

              <a href="https://www.linkedin.com/in/tariq-ali-ghunio-a8642a231/" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              <a href="mailto:tariqalighunio@gmail.com">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm-5.425-1.822l-6.575-5.329v12.501l6.575-7.172zm10.85 0l6.575 7.172v-12.501l-6.575 5.329zm-1.557 1.261l-3.868 3.135-3.868-3.135-8.11 8.848h23.956l-8.11-8.848z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="contact-form-side">
            <h2>Let's connect</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <input type="text" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required />
                <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
              </div>

              <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
              <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} required />

              <textarea name="message" placeholder="Message" rows="6" value={formData.message} onChange={handleChange} required></textarea>

              <button type="submit" className="send-message-btn">
                Send Message →
              </button>

              {status && <p className="form-status">{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;