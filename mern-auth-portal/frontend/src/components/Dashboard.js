import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (!user) {
    return (
      <div className="container">
        <h2>Loading...</h2>
      </div>
    );
  }

  

  return (
    <div className="container">
      <h1>Welcome, {user.firstName}!</h1>
      
      <div className="user-info">
        <h2>Your Information</h2>
        
        <div className="info-item">
          <div className="info-label">Name:</div>
          <div className="info-value">{user.firstName} {user.lastName}</div>
        </div>
        
        <div className="info-item">
          <div className="info-label">Email:</div>
          <div className="info-value">{user.email}</div>
        </div>
        
        <div className="info-item">
          <div className="info-label">Date of Birth:</div>
          <div className="info-value">{formatDate(user.dateOfBirth)}</div>
        </div>
        
        <div className="info-item">
          <div className="info-label">Phone:</div>
          <div className="info-value">{user.phoneNumber}</div>
        </div>
        
        <div className="info-item">
          <div className="info-label">Address:</div>
          <div className="info-value">
            {user.address.street}, {user.address.city}, {user.address.state} {user.address.zipCode}, {user.address.country}
          </div>
        </div>
        
        <div className="info-item">
          <div className="info-label">Member Since:</div>
          <div className="info-value">{formatDate(user.createdAt)}</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;