// src/components/atoms/Button/Button.jsx
import React from 'react';
import './Button.scss';

const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
  return (
    <button
      className={`btn btn--${variant} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
