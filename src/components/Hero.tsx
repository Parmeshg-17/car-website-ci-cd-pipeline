import React from 'react';
import '../styles/Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h2>Welcome to LuxeAuto</h2>
        <p>Discover the finest collection of premium and luxury vehicles</p>
        <a href="#cars" className="btn btn-primary">Explore Our Inventory</a>
      </div>
    </section>
  );
};

export default Hero;
