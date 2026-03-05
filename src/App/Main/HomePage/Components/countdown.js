import React, { useState, useEffect } from 'react';
import './countdown.css';
import Button from '../../../../Components/ui/button';

const ProductCountdown = () => {
  // 1. Using useState to hold the time
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 14, minutes: 22, seconds: 36
  });

  // 2. Using useEffect to create the ticking logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    // Clean up the timer when the component unmounts
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown-section">
      <div className="countdown-container">
        <div className="countdown-image-side">
          <img 
            src="https://6thsensefishing.com/cdn/shop/files/FishingRods-BW.png?v=1771278910&width=1920" 
            alt="Pro Series X1" 
            className="featured-product-img" 
          />
          <div className="countdown-badge">LIMITED DROP</div>
        </div>

        <div className="countdown-content">
          <span className="launch-tag">MARIA'S EXCLUSIVE</span>
          <h2 className="countdown-title">PRO SERIES X1 REEL</h2>
          <p className="countdown-text">
            Precision-engineered for the elite angler. Pre-order starts when the clock hits zero.
          </p>

          <div className="timer-grid">
            <div className="timer-block"><span>{timeLeft.days}</span><p>Days</p></div>
            <div className="timer-block"><span>{timeLeft.hours}</span><p>Hrs</p></div>
            <div className="timer-block"><span>{timeLeft.minutes}</span><p>Mins</p></div>
            <div className="timer-block"><span>{timeLeft.seconds}</span><p>Secs</p></div>
          </div>

          <Button variant="primary">NOTIFY ME</Button>
        </div>
      </div>
    </section>
  );
};

export default ProductCountdown;