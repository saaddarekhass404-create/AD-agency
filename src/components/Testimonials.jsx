import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "CEO, TechNova",
      content: "AD transformed our digital presence. Within 6 months of their SEO and Meta Ads campaign, our qualified leads increased by 300%. Their team is responsive, creative, and truly cares about results.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=1"
    },
    {
      name: "Michael Chen",
      role: "Founder, Zenith Retail",
      content: "The website they built for us is nothing short of a masterpiece. It perfectly captures our luxury brand identity and the user experience is flawless. Highly recommend their design team.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=11"
    },
    {
      name: "Elena Rodriguez",
      role: "Marketing Director, HealthPlus",
      content: "Their data-driven approach to Google Ads significantly reduced our customer acquisition cost. The transparent reporting and clear communication make them a joy to work with.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=5"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg text-gradient">Client Success Stories</h2>
        </div>

        <div className="testimonial-slider">
          <button className="slider-btn prev" onClick={prevTestimonial}>
            <ChevronLeft size={24} />
          </button>
          
          <div className="testimonial-content-wrapper glass-card">
            <Quote className="quote-icon" size={60} />
            
            <div className="testimonial-inner" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {testimonials.map((test, index) => (
                <div key={index} className="testimonial-slide">
                  <div className="stars text-gradient-blue">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="currentColor" />
                    ))}
                  </div>
                  <p className="testimonial-text">"{test.content}"</p>
                  <div className="testimonial-author">
                    <img src={test.image} alt={test.name} className="author-image" />
                    <div>
                      <h4 className="author-name">{test.name}</h4>
                      <span className="author-role">{test.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="slider-dots">
              {testimonials.map((_, index) => (
                <div 
                  key={index} 
                  className={`dot ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(index)}
                ></div>
              ))}
            </div>
          </div>

          <button className="slider-btn next" onClick={nextTestimonial}>
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
