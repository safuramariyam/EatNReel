import React from 'react';
import '../../styles/auth.css';

const Button = ({ 
  children, 
  type = 'button', 
  variant = 'primary',
  fullWidth = true,
  onClick,
  disabled = false 
}) => {
  const baseClass = 'auth-button';
  const variantClass = variant === 'secondary' ? 'auth-button-secondary' : '';
  const widthClass = fullWidth ? 'auth-button-full' : '';
  
  return (
    <button
      type={type}
      className={`${baseClass} ${variantClass} ${widthClass}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;