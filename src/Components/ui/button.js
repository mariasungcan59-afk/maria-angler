import React from 'react';
import './button.css';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  return (
    <button 
      className={`btn ${variant} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;