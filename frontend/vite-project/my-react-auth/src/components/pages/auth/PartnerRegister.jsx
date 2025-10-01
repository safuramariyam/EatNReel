import React from 'react';
import FormLayout from '../../shared/FormLayout';
import Button from '../../shared/Button';
import '../../../styles/auth.css';
import ThemeToggle from '../../shared/ThemeToggle';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PartnerRegister = () => {
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted!"); // Debug log

    const businessName = e.target.businessName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;
    const phoneNumber = e.target.phoneNumber.value;
    const contactName = e.target.contactName.value;

    console.log("Form data:", { businessName, email, address, phoneNumber, contactName }); // Debug log

    try {
      console.log("Sending request to backend..."); // Debug log
      
      const response = await axios.post('http://localhost:3000/api/auth/foodpartner/register', {
        name: businessName,
        email: email,
        password: password,
        address: address,
        contactPhone: phoneNumber,
        contactName: contactName
      }, {
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log("Partner registered:", response.data);

      // Navigate only after successful registration
      navigate('/create-food');
    } catch (error) {
      console.error("Full error object:", error); // Enhanced error logging
      console.error("Error response:", error.response);
      console.error("Error message:", error.message);
      
      const errorMessage = error.response?.data?.message || error.message || "Registration failed. Please try again.";
      alert(errorMessage);
    }
  };

  return (
    <>
      <ThemeToggle />

      <FormLayout 
        title="Restaurant Partner Registration" 
        linkText="Already a partner? Login here"
        linkTo="/partner/login"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Restaurant Business Name</label>
            <input 
              type="text"
              name="businessName"
              className="form-input" 
              placeholder="Enter business name"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Contact Person Name</label>
            <input 
              type="text"
              name="contactName"
              className="form-input" 
              placeholder="Enter contact person name"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Restaurant Address</label>
            <input 
              type="text"
              name="address"
              className="form-input" 
              placeholder="Enter restaurant address"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input 
              type="tel"
              name="phoneNumber"
              className="form-input" 
              placeholder="Enter phone number"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email"
              name="email"
              className="form-input" 
              placeholder="Enter restaurant email"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password"
              name="password"
              className="form-input" 
              placeholder="Create password"
              required
            />
          </div>
          
          <Button type="submit">
            Register as Partner
          </Button>
        </form>
      </FormLayout>
    </>
  );
};

export default PartnerRegister;