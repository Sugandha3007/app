import React from 'react';
import { ArrowRight, LogIn } from 'lucide-react';

const CTASection = () => {
  return (
    <section 
      id="signup"
      className="py-24 px-6"
      style={{ background: 'var(--gradient-hero)' }}
    >
      <div className="container mx-auto text-center">
        <h2 className="heading-1 mb-6">
          Start Saving Energy<br />in 60 Seconds
        </h2>
        <p className="body-large mb-10 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
          Join thousands of users making a real environmental impact with their digital habits
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="btn-primary flex items-center gap-2" style={{ fontSize: '1.125rem' }}>
            Sign Up Free
            <ArrowRight size={22} />
          </button>
          <button 
            id="login"
            className="btn-secondary flex items-center gap-2" 
            style={{ fontSize: '1.125rem' }}
          >
            <LogIn size={22} />
            Login Dashboard
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
