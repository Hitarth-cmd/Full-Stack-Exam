import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    dateOfBirth: '',
    phoneNumber: '',
    address: {
      street: '123 Main St',
      city: 'City',
      state: 'State',
      zipCode: '12345',
      country: 'Country'
    }
  });

  const [formErrors, setFormErrors] = useState({});

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Clear error when component mounts
  useEffect(() => {
    clearError();
  }, [clearError]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Support nested address fields: name like "address.street"
    if (name.startsWith('address.')) {
      const key = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        address: {
          ...prev.address,
          [key]: value
        }
      }));

      if (formErrors.address?.[key]) {
        setFormErrors(prev => ({
          ...prev,
          address: { ...(prev.address || {}), [key]: '' }
        }));
      }
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.firstName.trim()) errors.firstName = 'First name is required';
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    if (!formData.password) errors.password = 'Password is required';
    if (!formData.dateOfBirth) errors.dateOfBirth = 'Date of birth is required';
    if (!formData.phoneNumber.trim()) errors.phoneNumber = 'Phone number is required';
    if (!formData.address?.street.trim()) errors.address = { ...(errors.address || {}), street: 'Street is required' };
    if (!formData.address?.city.trim()) errors.address = { ...(errors.address || {}), city: 'City is required' };
    if (!formData.address?.state.trim()) errors.address = { ...(errors.address || {}), state: 'State is required' };
    if (!formData.address?.zipCode.trim()) errors.address = { ...(errors.address || {}), zipCode: 'ZIP code is required' };
    if (!formData.address?.country.trim()) errors.address = { ...(errors.address || {}), country: 'Country is required' };

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    // Password validation - must match backend requirements
    if (formData.password) {
      if (formData.password.length < 6) {
        errors.password = 'Password must be at least 6 characters long';
      } else {
        // Check for uppercase, lowercase, and number
        const hasUpperCase = /[A-Z]/.test(formData.password);
        const hasLowerCase = /[a-z]/.test(formData.password);
        const hasNumber = /\d/.test(formData.password);
        
        if (!hasUpperCase || !hasLowerCase || !hasNumber) {
          errors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
        }
      }
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    const result = await register(formData);
    
    if (result.success) {
      alert('Account created successfully! Please login with your credentials.');
      navigate('/login');
    } else if (result.errors) {
      const serverErrors = {};
      result.errors.forEach(error => {
        if (error.field?.startsWith('address.')) {
          const key = error.field.split('.')[1];
          serverErrors.address = { ...(serverErrors.address || {}), [key]: error.message };
        } else {
          serverErrors[error.field] = error.message;
        }
      });
      setFormErrors(serverErrors);
    }
  };

  return (
    <div className="container">
      <h2>Create Account</h2>
      
      {error && (
        <div className="error" style={{ marginBottom: '15px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Street</label>
          <input
            type="text"
            name="address.street"
            value={formData.address.street}
            onChange={handleChange}
            placeholder="Street address"
          />
          {formErrors.address?.street && <div className="error">{formErrors.address.street}</div>}
        </div>

        <div className="form-group">
          <label>City</label>
          <input
            type="text"
            name="address.city"
            value={formData.address.city}
            onChange={handleChange}
            placeholder="City"
          />
          {formErrors.address?.city && <div className="error">{formErrors.address.city}</div>}
        </div>

        <div className="form-group">
          <label>State</label>
          <input
            type="text"
            name="address.state"
            value={formData.address.state}
            onChange={handleChange}
            placeholder="State"
          />
          {formErrors.address?.state && <div className="error">{formErrors.address.state}</div>}
        </div>

        <div className="form-group">
          <label>ZIP Code</label>
          <input
            type="text"
            name="address.zipCode"
            value={formData.address.zipCode}
            onChange={handleChange}
            placeholder="ZIP code"
          />
          {formErrors.address?.zipCode && <div className="error">{formErrors.address.zipCode}</div>}
        </div>

        <div className="form-group">
          <label>Country</label>
          <input
            type="text"
            name="address.country"
            value={formData.address.country}
            onChange={handleChange}
            placeholder="Country"
          />
          {formErrors.address?.country && <div className="error">{formErrors.address.country}</div>}
        </div>
        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter your first name"
          />
          {formErrors.firstName && <div className="error">{formErrors.firstName}</div>}
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter your last name"
          />
          {formErrors.lastName && <div className="error">{formErrors.lastName}</div>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
          {formErrors.email && <div className="error">{formErrors.email}</div>}
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password123 (uppercase, lowercase, number)"
          />
          {formErrors.password && <div className="error">{formErrors.password}</div>}
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
          />
          {formErrors.dateOfBirth && <div className="error">{formErrors.dateOfBirth}</div>}
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter your phone number"
          />
          {formErrors.phoneNumber && <div className="error">{formErrors.phoneNumber}</div>}
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div className="link">
        Already have an account? <Link to="/login">Sign in here</Link>
      </div>
    </div>
  );
};

export default Register;