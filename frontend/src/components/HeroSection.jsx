import React from 'react';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          Clean Your Digital Waste.<br />
          Save The Planet.
        </h1>
        <p className="hero-subtitle">
          GreenBit helps you reduce invisible pollution by removing unused digital data 
          and lowering carbon emissions from cloud storage.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <button 
            onClick={() => scrollToSection('signup')}
            className="btn-primary flex items-center gap-2"
          >
            Get Started Free
            <ArrowRight size={20} />
          </button>
          <button 
            onClick={() => scrollToSection('login')}
            className="btn-secondary"
          >
            Login
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
