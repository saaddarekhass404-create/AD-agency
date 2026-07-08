import React, { useState } from 'react';
import { Phone, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormState({ name: '', email: '', phone: '', business: '', message: '' });
      alert('Message sent successfully!');
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-grid">
          
          <div className="contact-info glass-card">
            <h2 className="heading-lg text-gradient" style={{ marginBottom: '1rem' }}>Get In Touch</h2>
            <p className="text-lg" style={{ marginBottom: '3rem' }}>
              Let's discuss how we can help your business achieve its digital marketing goals.
            </p>
            
            <div className="info-item">
              <div className="info-icon">
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>AD</span>
              </div>
              <div>
                <h4 className="info-title">Business Name</h4>
                <p className="info-desc">AD Digital Marketing Agency</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <Phone size={24} className="text-gradient-blue" />
              </div>
              <div>
                <h4 className="info-title">Phone</h4>
                <p className="info-desc">+91 8600478117</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }} className="text-gradient-blue">@</span>
              </div>
              <div>
                <h4 className="info-title">Email</h4>
                <p className="info-desc">abubakardarekha.aa404@gmail.com</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <MapPin size={24} className="text-gradient-blue" />
              </div>
              <div>
                <h4 className="info-title">Address</h4>
                <p className="info-desc">Pudumji Paradise, Bhawani Peth,<br/>Pune – 411042, Maharashtra, India</p>
              </div>
            </div>

            <div className="map-container" style={{ marginTop: 'auto', borderRadius: '16px', overflow: 'hidden', height: '250px' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.518621183204!2d73.86475871142996!3d18.505459369601053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c06950000001%3A0xc6c76e271a396277!2sPudumjee%20Paradise!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps"
              ></iframe>
            </div>
          </div>
          
          <div className="contact-form-container glass-card">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required value={formState.name} onChange={handleChange} />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required value={formState.email} onChange={handleChange} />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" value={formState.phone} onChange={handleChange} />
              </div>
              
              <div className="form-group">
                <label htmlFor="business">Business Name</label>
                <input type="text" id="business" name="business" value={formState.business} onChange={handleChange} />
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" required value={formState.message} onChange={handleChange}></textarea>
              </div>
              
              <button type="submit" className={`btn btn-primary submit-btn ${isSubmitting ? 'loading' : ''}`} disabled={isSubmitting}>
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
