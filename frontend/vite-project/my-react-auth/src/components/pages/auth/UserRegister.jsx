import React from 'react';
import FormLayout from '../../shared/FormLayout';
import Button from '../../shared/Button';
import '../../../styles/auth.css';
import ThemeToggle from '../../shared/ThemeToggle';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const Name = e.target.Name.value;
    const Email = e.target.Email.value;
    const Password = e.target.Password.value;

    try {
      const response = await axios.post('http://localhost:3000/api/auth/register', {
        fullName: Name,
        email: Email,
        password: Password
      });

      console.log("User registered:", response.data);

      // Navigate only after successful registration
      navigate('/');
    } catch (error) {
      console.error("Registration failed:", error.response?.data || error.message);
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <>
      <ThemeToggle />

      <FormLayout 
        title="User Registration" 
        linkText="Already have an account? Login here"
        linkTo="/user/login"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input 
              type="text" 
              name="Name"
              className="form-input" 
              placeholder="Enter your username"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              name="Email"
              className="form-input" 
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              name="Password"
              className="form-input" 
              placeholder="Create password"
              required
            />
          </div>
        
          <Button type="submit">
            Register
          </Button>
        </form>
      </FormLayout>
    </>
  );
};

export default UserRegister;