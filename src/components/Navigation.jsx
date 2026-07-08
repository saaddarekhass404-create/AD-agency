import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navigation.css';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'glass scanned' : ''}`}>
      <div className="container nav-container">
        <a href="#" className="logo">
          <img src="/logo.png" alt="AD Logo" style={{ height: '50px' }} />
        </a>

        <div className="desktop-menu">
          <a href="#" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#why-choose-us" className="nav-link">Why Choose Us</a>
          <a href="#testimonials" className="nav-link">Testimonials</a>
          <a href="#contact" className="btn btn-primary btn-sm">Contact</a>
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? 'active' : ''} glass`}>
        <a href="#" className="nav-link" onClick={() => setIsOpen(false)}>Home</a>
        <a href="#about" className="nav-link" onClick={() => setIsOpen(false)}>About</a>
        <a href="#services" className="nav-link" onClick={() => setIsOpen(false)}>Services</a>
        <a href="#why-choose-us" className="nav-link" onClick={() => setIsOpen(false)}>Why Choose Us</a>
        <a href="#testimonials" className="nav-link" onClick={() => setIsOpen(false)}>Testimonials</a>
        <a href="#contact" className="btn btn-primary btn-sm" onClick={() => setIsOpen(false)}>Contact</a>
      </div>
    </nav>
  );
};

export default Navigation;
