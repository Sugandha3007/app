import React from 'react';
import { Link2, ScanLine, Sparkles } from 'lucide-react';
import { howItWorksSteps } from '../mockData';

const HowItWorks = () => {
  const iconMap = {
    link: Link2,
    scan: ScanLine,
    sparkles: Sparkles
  };

  return (
    <section id="how-it-works" className="py-20 px-6" style={{ background: 'var(--bg-page)' }}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">How GreenBit Works</h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
            Three simple steps to start reducing your digital carbon footprint
          </p>
        </div>

        <div className="ai-grid max-w-5xl mx-auto">
          {howItWorksSteps.map((step, index) => {
            const Icon = iconMap[step.icon];
            return (
              <div key={step.id} className="product-card relative">
                <div 
                  className="absolute -top-4 -left-4 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ background: 'var(--gradient-button)' }}
                >
                  {step.id}
                </div>
                <div 
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
                  style={{ 
                    background: 'var(--accent-wash)',
                    border: '2px solid var(--accent-primary)'
                  }}
                >
                  <Icon size={40} color="var(--accent-text)" />
                </div>
                <h3 className="product-card-title mb-3">
                  {step.title}
                </h3>
                <p className="product-card-description">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
