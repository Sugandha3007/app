import React from 'react';
import { Check, Leaf } from 'lucide-react';
import { benefitPoints } from '../mockData';

const BenefitSection = () => {
  return (
    <section className="py-20 px-6" style={{ background: 'var(--bg-section)' }}>
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Text Content */}
          <div>
            <h2 className="heading-2 mb-6">
              Why Digital Cleanup Matters
            </h2>
            <div className="space-y-4 mb-8">
              {benefitPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div 
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-1"
                    style={{ background: 'var(--accent-primary)' }}
                  >
                    <Check size={16} color="white" />
                  </div>
                  <p className="body-medium" style={{ color: 'var(--text-body)' }}>
                    {point}
                  </p>
                </div>
              ))}
            </div>
            <div 
              className="p-6 rounded-2xl"
              style={{ 
                background: 'var(--accent-wash)',
                border: '2px solid var(--accent-primary)'
              }}
            >
              <p 
                className="body-large font-semibold"
                style={{ color: 'var(--accent-text)' }}
              >
                "Every GB deleted reduces long-term carbon emissions."
              </p>
            </div>
          </div>

          {/* Illustration */}
          <div className="flex items-center justify-center">
            <div 
              className="product-card w-full max-w-md p-12"
              style={{ 
                background: 'var(--gradient-hero)',
                borderColor: 'var(--accent-primary)'
              }}
            >
              <div className="flex flex-col items-center text-center space-y-6">
                <div 
                  className="w-32 h-32 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(255, 255, 255, 0.9)' }}
                >
                  <Leaf size={80} color="var(--accent-text)" strokeWidth={1.5} />
                </div>
                <p 
                  className="body-large font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Transform Digital Waste<br />into Environmental Action
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitSection;
