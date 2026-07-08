import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import './WhyChooseUs.css';

gsap.registerPlugin(ScrollTrigger);

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);

  const reasons = [
    'Result Driven Strategies',
    'Experienced Professionals',
    'Transparent Reporting',
    'Affordable Packages',
    'Creative Campaigns',
    'Fast Support',
    'ROI Focused Marketing'
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.why-title',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );

      gsap.fromTo(itemsRef.current,
        { x: -50, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.1, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.why-list',
            start: 'top 80%'
          }
        }
      );

      gsap.fromTo('.why-image',
        { scale: 0.8, opacity: 0, rotateY: -15 },
        { 
          scale: 1, 
          opacity: 1, 
          rotateY: 0,
          duration: 1.5, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-image-container',
            start: 'top 75%'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="why-choose-us" className="section why-section" ref={sectionRef}>
      <div className="container">
        <div className="why-grid">
          <div className="why-content">
            <h2 className="heading-lg why-title text-gradient">Why Choose AD?</h2>
            <p className="text-lg why-title" style={{ marginTop: '1.5rem', marginBottom: '3rem' }}>
              We don't just build campaigns; we build partnerships. Our commitment to your success sets us apart in the digital landscape.
            </p>
            
            <div className="why-list">
              {reasons.map((reason, index) => (
                <div 
                  key={index} 
                  className="why-item"
                  ref={el => itemsRef.current[index] = el}
                >
                  <CheckCircle2 className="why-icon text-gradient-blue" size={24} />
                  <span className="why-text">{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="why-image-container">
            <div className="why-image glass-card glow-blue">
              {/* Abstract 3D illustration representation */}
              <div className="abstract-shape shape-1"></div>
              <div className="abstract-shape shape-2"></div>
              <div className="abstract-shape shape-3"></div>
              <div className="glass-overlay"></div>
              <div className="stats-float glass">
                <span className="stats-number text-gradient-blue">500%</span>
                <span className="stats-text">Avg ROI Increase</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
