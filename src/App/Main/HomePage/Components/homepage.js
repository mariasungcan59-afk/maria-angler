import React from 'react';
import './homepage.css';

// Importing UI components from the global UI folder
import Navbar from '../../../../Components/ui/navbar';

// Importing page-specific components from the local folder
import HeroSection from './herosection';
import CategoryGrid from './categorygrid';
import CardList from './cardlist';
import ProductCountdown from './countdown';

const HomePage = () => {
  return (
    <div className="homepage-wrapper">
      {/* Reusable UI Component */}
      <Navbar />

      <main>
        {/* HomePage-specific Components */}
        <HeroSection />
        
        <div className="container-sand">
          <CategoryGrid />
        </div>

        {/* Trendy Products Section */}
        <CardList />

        {/* New Product Release Section */}
        <ProductCountdown />

        {/* Feature Highlights Section (Upper Footer Content) */}
        <section className="service-highlights">
          <div className="highlight-item">
            <span>🚢</span>
            <h4>FREE SHIPPING</h4>
            <p>On orders over $100</p>
          </div>
          <div className="highlight-item">
            <span>🛡️</span>
            <h4>SECURE PAYMENT</h4>
            <p>100% secure checkout</p>
          </div>
          <div className="highlight-item">
            <span>🔄</span>
            <h4>30 DAYS RETURN</h4>
            <p>Easy returns policy</p>
          </div>
        </section>
      </main>

      <footer className="footer-simple">
        <p>&copy; 2026 Maria’s Angler Supply. Owned by Maria Sungcan.</p>
      </footer>
    </div>
  );
};

export default HomePage;