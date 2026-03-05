import React from 'react';
import './categorygrid.css';
import Button from '../../../../Components/ui/button';

const CategoryGrid = () => {
  const rodReelImg = "https://www.aftco.com/cdn/shop/articles/buyers-guide-freshwater-fishing-rod-and-reel.jpg?format=webp&v=1741795036&width=1100";
  const apparelImg = "https://images.pexels.com/photos/1036856/pexels-photo-1036856.jpeg?auto=compress&cs=tinysrgb&w=800";
  const baitImg = "https://images.pexels.com/photos/2516423/pexels-photo-2516423.jpeg?auto=compress&cs=tinysrgb&w=600";
  const giftCardImg = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoPmeifE88S6sSb9K-dbL1zvQ5FduK5a1_BA&s";

  return (
    <section className="category-section">
      <div className="grid-container">
        
        {/* Large Block: Rods & Reels */}
        <div className="category-item large-item" style={{backgroundImage: `url(${rodReelImg})`}}>
          <div className="category-overlay">
            <div className="category-info">
              <h3>ROD & REEL COLLECTION</h3>
              <Button variant="outline" className="white-btn">VIEW ALL</Button>
            </div>
          </div>
        </div>

        <div className="category-column">
          {/* Top Small Block: Apparel */}
          <div className="category-item small-item" style={{backgroundImage: `url(${apparelImg})`}}>
            <div className="category-overlay">
              <div className="category-info">
                <h3>APPAREL</h3>
                <Button variant="outline" className="white-btn">SHOP</Button>
              </div>
            </div>
          </div>
          
          <div className="category-row">
            {/* Bottom Mini 1: Bait (Added Button & standardized structure) */}
            <div className="category-item mini-item" style={{backgroundImage: `url(${baitImg})`}}>
              <div className="category-overlay">
                <div className="category-info">
                  <h3>BAIT</h3>
                  <Button variant="outline" className="white-btn mini-btn">SHOP</Button>
                </div>
              </div>
            </div>

            {/* Bottom Mini 2: Gift Cards (Standardized alignment) */}
            <div className="category-item mini-item" style={{backgroundImage: `url(${giftCardImg})`}}>
              <div className="category-overlay">
                <div className="category-info">
                  <h3 className="seafoam-text">GIFT CARDS</h3>
                  <p>Digital Delivery</p>
                  <Button variant="outline" className="white-btn mini-btn">BUY</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;