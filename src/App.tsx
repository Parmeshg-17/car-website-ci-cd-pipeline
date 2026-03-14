import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CarList from './components/CarList';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/App.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <Header />
      <Hero />
      <CarList />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
