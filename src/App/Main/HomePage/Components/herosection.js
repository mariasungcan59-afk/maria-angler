import React from 'react';
import './herosection.css';
import Button from '../../../../Components/ui/button';

const HeroSection = () => {
  return (
    <section className="hero">
      {/* Background Layer for the Ocean Photo */}
      <div className="hero-bg-overlay"></div>
      
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-subtitle">NEW TREND 2026</span>
          <h1 className="hero-title">MASTER THE OCEAN WITH QUALITY GEAR</h1>
          <p className="hero-description">
            Equipping Maria Sungcan's fellow anglers with professional-grade 
            rods, reels, and tackle for the ultimate fishing experience.
          </p>
          <Button variant="primary" className="hero-cta">SHOP COLLECTION</Button>
        </div>

        <div className="hero-main-photo-wrapper">
          {/* Main Photo representing the gear */}
          <img 
            src="https://media.istockphoto.com/id/471194270/photo/fishing-lures-in-tackle-boxes-with-spinning-rod-and-net.jpg?s=612x612&w=0&k=20&c=UDcwCqj2hwl3v2qM8WgXE5WHNfr0bn4DEnVINp4FUDk=" 
            alt="Professional Fishing Gear" 
            className="hero-main-img"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;