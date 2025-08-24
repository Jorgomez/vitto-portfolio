import React from 'react';
import { actressInfo } from '../../data/portfolio';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1 className="hero-title">{actressInfo.name}</h1>
        <h2 className="hero-subtitle">{actressInfo.profession}</h2>
      </div>
    </div>
  );
};

export default Hero; 