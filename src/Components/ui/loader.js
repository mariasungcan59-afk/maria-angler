import React from 'react';
import './loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="fishing-reel-spinner"></div>
      <p>Casting lines...</p>
    </div>
  );
};

export default Loader;