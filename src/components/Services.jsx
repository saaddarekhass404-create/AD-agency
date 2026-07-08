import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Search, 
  Target, 
  Share2, 
  Layout, 
  Code2, 
  Palette, 
  PenTool, 
  Video, 
  FileText, 
  Mail, 
  Cpu 
} from 'lucide-react';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const services = [
    { title: 'Search Engine Optimization', icon: <Search size={32} /> },
    { title: 'Google Ads', icon: <Target size={32} /> },
    { title: 'Meta Ads', icon: <Share2 size={32} /> },
    { title: 'Social Media Marketing', icon: <Share2 size={32} /> },
    { title: 'Website Design', icon: <Layout size={32} /> },
    { title: 'Website Development', icon: <Code2 size={32} /> },
    { title: 'Brand Identity', icon: <Palette size={32} /> },
    { title: 'Graphic Design', icon: <PenTool size={32} /> },
    { title: 'Video Editing', icon: <Video size={32} /> },
    { title: 'Content Creation', icon: <FileText size={32} /> },
    { title: 'Email Marketing', icon: <Mail size={32} /> },
    { title: 'AI Automation', icon: <Cpu size={32} /> }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.services-title',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      );

      gsap.fromTo(cardsRef.current,
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.1, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 80%'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e, index) => {
    const card = cardsRef.current[index];
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    gsap.to(card, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = (index) => {
    const card = cardsRef.current[index];
    if (!card) return;
    
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  return (
    <section id="services" className="section services-section" ref={sectionRef}>
      <div className="container">
        <div className="services-header">
          <h2 className="heading-lg services-title text-gradient">Our Premium Services</h2>
          <p className="text-lg services-title" style={{ maxWidth: '600px', margin: '1rem auto 4rem auto', textAlign: 'center' }}>
            Comprehensive digital marketing solutions designed to elevate your brand and drive measurable growth.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card glass-card"
              ref={el => cardsRef.current[index] = el}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
            >
              <div className="service-icon text-gradient-blue">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <div className="service-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
