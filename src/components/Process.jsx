import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Process.css';

gsap.registerPlugin(ScrollTrigger);

const Process = () => {
  const sectionRef = useRef(null);
  const stepsRef = useRef([]);

  const processSteps = [
    { title: 'Consultation', description: 'We start by understanding your business goals and current digital presence.' },
    { title: 'Research', description: 'Deep dive into market analysis, competitor research, and audience targeting.' },
    { title: 'Strategy', description: 'Developing a customized, data-driven roadmap to achieve your objectives.' },
    { title: 'Execution', description: 'Implementing the strategy across chosen channels with precision.' },
    { title: 'Optimization', description: 'Continuous monitoring and refinement to maximize ROI.' },
    { title: 'Growth', description: 'Scaling successful campaigns and driving sustainable business growth.' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate line
      gsap.to('.process-line-progress', {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.process-timeline',
          start: 'top 50%',
          end: 'bottom 50%',
          scrub: 1
        }
      });

      // Animate steps
      stepsRef.current.forEach((step, i) => {
        gsap.fromTo(step,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 75%'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="section process-section" ref={sectionRef}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 className="heading-lg text-gradient">How We Work</h2>
          <p className="text-lg" style={{ marginTop: '1rem' }}>Our proven process for delivering exceptional results.</p>
        </div>

        <div className="process-timeline">
          <div className="process-line"></div>
          <div className="process-line-progress"></div>
          
          {processSteps.map((step, index) => (
            <div 
              key={index} 
              className={`process-step ${index % 2 === 0 ? 'left' : 'right'}`}
              ref={el => stepsRef.current[index] = el}
            >
              <div className="process-content glass-card">
                <div className="process-number text-gradient-blue">0{index + 1}</div>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-description">{step.description}</p>
              </div>
              <div className="process-dot glow-blue"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
