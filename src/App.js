import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

import { CompanyList, AddCompany, CompanyDetail } from './pages';
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<CompanyList />} />
          <Route path="/add-company" element={<AddCompany />} />
          <Route path="/company/:id" element={<CompanyDetail />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
