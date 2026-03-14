import React from 'react';
import '../styles/Features.css';

const Features: React.FC = () => {
  const features = [
    {
      icon: '🎯',
      title: 'Premium Selection',
      description: 'Curated collection of the finest luxury and premium vehicles'
    },
    {
      icon: '🔧',
      title: 'Professional Service',
      description: 'Expert maintenance and support from certified technicians'
    },
    {
      icon: '💰',
      title: 'Flexible Financing',
      description: 'Competitive rates and flexible payment options available'
    },
    {
      icon: '🛡️',
      title: 'Warranty Protection',
      description: 'Comprehensive warranty coverage for peace of mind'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <h2 className="section-title">Why Choose LuxeAuto</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
