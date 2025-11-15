import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useApp } from '../context/AppContext';
import { Header } from '../components';
import './AddCompany.css';

const AddCompany = () => {
  const { addCompany } = useApp();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    foundedDate: '',
    logo: '',
    logoColor: '#7b2cbf'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.address && formData.city && formData.foundedDate) {
      const companyId = addCompany(formData);
      setTimeout(() => {
        navigate('/', { state: { message: 'Company added successfully!', scrollToCompany: companyId } });
      }, 100);
    } else {
      alert('Please fill in all required fields');
    }
  };

  return (
    <div className="add-company-page">
      <Header />
      <div className="content">
        <div className="form-container">
          <h2>Add New Company</h2>
          <form onSubmit={handleSubmit} className="add-company-form">
            <div className="form-group">
              <label>Company Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter company name"
              />
            </div>
            <div className="form-group">
              <label>Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="Enter company address"
              />
            </div>
            <div className="form-group">
              <label>City *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                placeholder="Enter city"
              />
            </div>
            <div className="form-group">
              <label>Founded Date * (DD-MM-YYYY)</label>
              <input
                type="text"
                name="foundedDate"
                value={formData.foundedDate}
                onChange={handleChange}
                required
                placeholder="01-01-2016"
                pattern="\d{2}-\d{2}-\d{4}"
              />
            </div>
            <div className="form-group">
              <label>Logo (Text/Emoji)</label>
              <input
                type="text"
                name="logo"
                value={formData.logo}
                onChange={handleChange}
                placeholder="Enter logo text or emoji"
              />
            </div>
            <div className="form-group">
              <label>Logo Color</label>
              <input
                type="color"
                name="logoColor"
                value={formData.logoColor}
                onChange={handleChange}
              />
            </div>
            <div className="form-actions">
              <button type="button" onClick={() => navigate('/')} className="cancel-btn">
                Cancel
              </button>
              <button type="submit" className="submit-btn">
                Add Company
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCompany;

