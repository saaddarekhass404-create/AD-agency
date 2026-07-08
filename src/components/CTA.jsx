import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CTA.css';

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cta-content',
        { scale: 0.9, opacity: 0 },
        { 
          scale: 1, 
          opacity: 1, 
          duration: 1, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 75%'
          }
        }
      );
    }, ctaRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section cta-section" ref={ctaRef}>
      <div className="container">
        <div className="cta-box glass-card glow-blue">
          <div className="cta-particles"></div>
          <div className="cta-content">
            <h2 className="heading-lg cta-title">Ready to Grow Your Business?</h2>
            <p className="text-lg cta-desc">
              Join the hundreds of businesses that have transformed their digital presence and scaled their revenue with AD.
            </p>
            <a href="#contact" className="btn btn-primary cta-btn">
              Book Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
