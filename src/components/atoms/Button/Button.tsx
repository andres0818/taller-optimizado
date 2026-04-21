// src/components/atoms/Button/Button.tsx
import React, { ReactNode, MouseEventHandler } from 'react';
import './Button.scss';

type ButtonProps = {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
};

const Button = ({ children, onClick, variant = 'primary', className = '',}: ButtonProps) => {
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