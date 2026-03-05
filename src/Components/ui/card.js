import React from 'react';
import './card.css';
import Button from './button';


const Card = ({ image, category, title, price, oldPrice }) => {
  return (
    <div className="product-card">
      <div className="image-container">
        {image ? <img src={image} alt={title} /> : <div className="placeholder" />}
        {oldPrice && <div className="sale-tag">SALE</div>}
      </div>
      <div className="card-details">
        <span className="category-label">{category}</span>
        <h4 className="product-name">{title}</h4>
        <div className="price-row">
          <span className="current-price">${price}</span>
          {oldPrice && <span className="old-price">${oldPrice}</span>}
        </div>
        <Button variant="primary" className="add-to-cart-btn">Add to Cart</Button>
      </div>
    </div>
  );
};

export default Card;