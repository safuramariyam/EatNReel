import React from 'react';
import FormLayout from '../shared/FormLayout';
import Button from '../shared/Button';
import '../../styles/auth.css';
import ThemeToggle from '../shared/ThemeToggle';

const PartnerRegister = () => {
  return (
    <>
      <ThemeToggle />

      <FormLayout 
        title="Restaurant Partner Registration" 
        linkText="Already a partner? Login here"
        linkTo="/partner/login"

       
      >
        <form>
          <div className="form-group">
            <label className="form-label">Restaurant Partner Name</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Enter restaurant name"
            />
          </div>

          

          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="Enter restaurant email"
            />
          </div>


          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              placeholder="Create password"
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
