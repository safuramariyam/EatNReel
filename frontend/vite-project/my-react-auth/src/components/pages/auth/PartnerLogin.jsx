import React from "react";
import FormLayout from '../../shared/FormLayout';
import Button from '../../shared/Button';
import '../../../styles/auth.css';
import ThemeToggle from "../../shared/ThemeToggle";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PartnerLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const Email = e.target.Email.value;
    const Password = e.target.Password.value;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/foodpartner/login",
        {
          email: Email,
          password: Password,
        },
        {
          withCredentials: true, // Important for sending/receiving cookies
        }
      );

      console.log("User logged in:", response.data);

      // Navigate to home or dashboard after successful login
      navigate("/create-food");
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);

      // Show specific error message
      const errorMessage =
        error.response?.data?.message || "Login failed. Please try again.";
      alert(errorMessage);
    }
  };

  return (
    <>
      <ThemeToggle />
      <FormLayout
        title="Restaurant Partner Login"
        linkText="New restaurant partner? Register here"
        linkTo="/partner/register"
      >
        <form onSubmit={handleSubmit}>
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
              placeholder="Enter your password"
              required
            />
          </div>
          
          <Button type="submit">
            Login
          </Button>
        </form>
      </FormLayout>
    </>
  );
};

export default PartnerLogin;
