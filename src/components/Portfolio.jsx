import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import './Portfolio.css';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const sectionRef = useRef(null);
  const projectsRef = useRef([]);

  const projects = [
    { title: 'Nexus E-Commerce', category: 'Website Development', image: 'linear-gradient(45deg, #1e3c72 0%, #2a5298 100%)' },
    { title: 'Lumina Healthcare', category: 'Brand Identity', image: 'linear-gradient(45deg, #093028 0%, #237A57 100%)' },
    { title: 'Vista Real Estate', category: 'Digital Marketing', image: 'linear-gradient(45deg, #141E30 0%, #243B55 100%)' },
    { title: 'Savor Restaurant', category: 'Social Media', image: 'linear-gradient(45deg, #870000 0%, #190A05 100%)' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.portfolio-header',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );

      projectsRef.current.forEach((project, i) => {
        gsap.fromTo(project,
          { y: 100, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 1, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: project,
              start: 'top 85%'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="portfolio" className="section portfolio-section" ref={sectionRef}>
      <div className="container">
        <div className="portfolio-header">
          <h2 className="heading-lg text-gradient">Selected Works</h2>
          <p className="text-lg" style={{ marginTop: '1rem' }}>
            Explore our premium portfolio of successful digital campaigns and flawless web experiences.
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="portfolio-item glass-card"
              ref={el => projectsRef.current[index] = el}
            >
              <div className="portfolio-image" style={{ background: project.image }}>
                <div className="portfolio-overlay">
                  <div className="portfolio-view-btn">
                    <ArrowUpRight size={32} />
                  </div>
                </div>
              </div>
              <div className="portfolio-info">
                <span className="portfolio-category text-gradient-blue">{project.category}</span>
                <h3 className="portfolio-title">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <a href="#" className="btn btn-secondary">View All Projects</a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
