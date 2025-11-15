import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [companies, setCompanies] = useState([
    {
      id: 1,
      name: 'Graffersid Web and App Development',
      address: '816, Shekhar Central, Manorama Ganj, AB road, New Palasia, Indore (M.P.)',
      city: 'Indore',
      foundedDate: '01-01-2016',
      logo: 'G',
      logoColor: '#1a237e',
      rating: 4.5,
      reviews: [
        {
          id: 1,
          reviewerName: 'Jorgue Watson',
          date: '01-01-2022',
          time: '14:33',
          rating: 3,
          reviewText: 'Graffersid one of the best Company dolor sit amet, consectetur adipiscing elit. Congue netus feugiat elit suspendisse commodo. Pellentesque risus suspendisse mattis et massa. Ultrices ac at nibh et. Aliquam aliquam ultricies ac pulvinar eleifend duis. Eget congue fringilla quam ut mattis tortor posuere semper ac. Sem egestas vestibulum faucibus montes. Gravida sit non arcu consequat.',
          profilePic: 'JW'
        },
        {
          id: 2,
          reviewerName: 'Jenny kole',
          date: '12-01-2022',
          time: '15:00',
          rating: 3,
          reviewText: 'Graffersid one of the best Company dolor sit amet, consectetur adipiscing elit. Congue netus feugiat elit suspendisse commodo. Pellentesque risus suspendisse mattis et massa. Ultrices ac at nibh et.',
          profilePic: 'JK'
        },
        {
          id: 3,
          reviewerName: 'John Doe',
          date: '15-01-2022',
          time: '10:20',
          rating: 5,
          reviewText: 'Excellent company with great service and support.',
          profilePic: 'JD'
        },
        {
          id: 4,
          reviewerName: 'Jane Smith',
          date: '20-01-2022',
          time: '16:45',
          rating: 4,
          reviewText: 'Very professional team and quality work.',
          profilePic: 'JS'
        },
        {
          id: 5,
          reviewerName: 'Mike Johnson',
          date: '25-01-2022',
          time: '11:30',
          rating: 5,
          reviewText: 'Outstanding experience working with this company.',
          profilePic: 'MJ'
        }
      ]
    },
    {
      id: 2,
      name: 'Code Tech Company',
      address: '414, Kanha Appartment, Bhawarkua, Indore (M.P.)',
      city: 'Indore',
      foundedDate: '01-01-2016',
      logo: '<CT>',
      logoColor: '#2e7d32',
      rating: 4.5,
      reviews: []
    },
    {
      id: 3,
      name: 'Innogent Pvt. Ltd.',
      address: '910, Shekhar Central, Manorama Ganj, AB road, New Palasia, Indore (M.P.)',
      city: 'Indore',
      foundedDate: '01-01-2016',
      logo: '💡',
      logoColor: '#f57c00',
      rating: 4.5,
      reviews: []
    }
  ]);

  const addCompany = (company) => {
    const defaultLogo = company.logo || (company.name ? company.name.charAt(0).toUpperCase() : '?');
    
    const newId = companies.length > 0 
      ? Math.max(...companies.map(c => c.id), 0) + 1 
      : 1;
    
    const newCompany = {
      id: newId,
      ...company,
      logo: defaultLogo,
      rating: 0,
      reviews: []
    };
    
    setCompanies(prevCompanies => {
      const maxId = prevCompanies.length > 0 
        ? Math.max(...prevCompanies.map(c => c.id), 0) 
        : 0;
      const finalId = Math.max(newId, maxId + 1);
      
      return [...prevCompanies, { ...newCompany, id: finalId }];
    });
    
    return newId;
  };

  const addReview = (companyId, review) => {
    const updatedCompanies = companies.map(company => {
      if (company.id === companyId) {
        const newReview = {
          id: company.reviews.length + 1,
          ...review
        };
        const updatedReviews = [...company.reviews, newReview];
        const avgRating = updatedReviews.length > 0
          ? updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length
          : 0;
        return {
          ...company,
          reviews: updatedReviews,
          rating: Math.round(avgRating * 10) / 10
        };
      }
      return company;
    });
    setCompanies(updatedCompanies);
  };

  return (
    <AppContext.Provider value={{ companies, addCompany, addReview }}>
      {children}
    </AppContext.Provider>
  );
};

