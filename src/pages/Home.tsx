import React from 'react';
import Header from '../components/common/Header';
import Hero from '../components/home/Hero';
import mainImage2 from '../assets/images/main2.jpg';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div 
      className="home-container"
      style={{
        backgroundImage: `url(${mainImage2})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        width: '100%'
      }}
    >
      <Header />
      <Hero />
    </div>
  );
};

export default Home; 