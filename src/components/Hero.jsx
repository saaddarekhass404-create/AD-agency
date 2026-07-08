import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Stars } from '@react-three/drei';
import gsap from 'gsap';
import './Hero.css';

const ParticleBackground = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} color="#0066ff" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      {/* Subtle floating orb */}
      <FloatingOrb position={[2, 1, -2]} color="#0066ff" scale={0.5} speed={1.5} />
      <FloatingOrb position={[-3, -1, -5]} color="#ffffff" scale={0.3} speed={1} />
    </Canvas>
  );
};

const FloatingOrb = ({ position, color, scale, speed }) => {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.position.y = position[1] + Math.sin(t * speed) * 0.5;
    meshRef.current.rotation.x = Math.cos(t * speed * 0.5);
    meshRef.current.rotation.y = Math.sin(t * speed * 0.5);
  });

  return (
    <Sphere ref={meshRef} position={position} args={[scale, 32, 32]}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} wireframe />
    </Sphere>
  );
};

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo('.hero-title', 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.2 }
    )
    .fromTo('.hero-subtitle',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo('.hero-ctas',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    );
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-background">
        <ParticleBackground />
      </div>
      
      <div className="container hero-content" ref={textRef}>
        <h1 className="heading-xl hero-title">
          Grow Your Business with <br />
          <span className="text-gradient-blue">Powerful Digital Marketing</span>
        </h1>
        <p className="text-lg hero-subtitle">
          We help businesses increase visibility, generate quality leads, build strong brands, and achieve measurable growth through innovative digital marketing solutions.
        </p>
        <div className="hero-ctas">
          <a href="#contact" className="btn btn-primary">Get Free Consultation</a>
          <a href="#services" className="btn btn-secondary">View Our Services</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
