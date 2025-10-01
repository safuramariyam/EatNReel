import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/auth.css';

const FormLayout = ({ title, children, linkText, linkTo }) => {
  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2 className="auth-title">{title}</h2>
        {children}
        <Link to={linkTo} className="auth-link">{linkText}</Link>
      </div>
    </div>
  );
};

export default FormLayout;