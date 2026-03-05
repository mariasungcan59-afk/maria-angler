import React from 'react';
import './badge.css';

const Badge = ({ text, type = 'info' }) => {
  return (
    <span className={`badge ${type}`}>
      {text}
    </span>
  );
};

export default Badge;