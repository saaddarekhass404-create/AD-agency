import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const countersRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text elements
      gsap.fromTo('.about-text', 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          stagger: 0.2, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      );

      // Animate counters
      countersRef.current.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        gsap.to(counter, {
          innerHTML: target,
          duration: 2.5,
          ease: 'power2.out',
          snap: { innerHTML: 1 },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { label: 'Projects Completed', value: 50, suffix: '+' },
    { label: 'Happy Clients', value: 50, suffix: '+' },
    { label: 'Years Experience', value: 1, suffix: '+' },
    { label: 'Client Satisfaction', value: 95, suffix: '%' },
  ];

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="heading-lg about-text text-gradient">Who We Are</h2>
            <div className="about-description">
              <p className="text-lg about-text">
                AD is a modern digital marketing agency dedicated to helping businesses grow online. We combine creativity, strategy, and technology to deliver powerful marketing campaigns that produce real business results.
              </p>
              <p className="text-lg about-text" style={{ marginTop: '1.5rem' }}>
                Our approach is rooted in data and driven by innovation. Whether you are looking to increase visibility, generate quality leads, or build a strong brand presence, we have the expertise to make it happen.
              </p>
            </div>
            <a href="#contact" className="btn btn-primary about-text" style={{ marginTop: '2.5rem' }}>
              Learn More
            </a>
          </div>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card glass-card about-text">
                <div className="stat-value text-gradient-blue">
                  <span 
                    ref={el => countersRef.current[index] = el} 
                    data-target={stat.value}
                  >
                    0
                  </span>
                  {stat.suffix}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
