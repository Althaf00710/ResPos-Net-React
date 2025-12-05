import React, { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './Components/Sidebar/Sidebar';
import Dashboard from './Pages/Dashboard/Dashboard';
import Sales from './Pages/Sales/Sales';
import Users from './Pages/Users/Users';
import FoodItems from './Pages/FoodItems/FoodItems';
import FoodCategories from './Pages/FoodCategories/FoodCategories';
import PreOrders from './Pages/PreOrders/PreOrders';
import Customers from './Pages/Customers/Customers';
import Reviews from './Pages/Reviews/Reviews';
import TransactionCategory from './Pages/Transactions/TransactionCategory/TransactionCategory';
import OtherTransaction from './Pages/Transactions/OtherTransaction/OtherTransaction';
import BankAccounts from './Pages/Transactions/BankAccounts/BankAccounts';
import BankTransaction from './Pages/Transactions/BankTransaction/BankTransaction';
import Summary from './Pages/Summary/Summary';
import About from './Pages/About/About';
import Login from './Pages/Login/Login';
import AuthWrapper from './AuthWrapper';  

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('user')); 

  const handleLoginSuccess = () => {
    setIsAuthenticated(true); 
  };

  return (
    <Router>
      <AuthWrapper isAuthenticated={isAuthenticated}>
        {isAuthenticated ? (
          <div className="app-container">
            <Sidebar setIsAuthenticated={setIsAuthenticated} /> 
            <div className="main-content">
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/sales" element={<Sales />} />
                <Route path="/users" element={<Users />} />
                <Route path="/food-items" element={<FoodItems />} />
                <Route path="/food-categories" element={<FoodCategories />} />
                <Route path="/pre-orders" element={<PreOrders />} />
                <Route path="/customers" element={<Customers />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/transaction-category" element={<TransactionCategory />} />
                <Route path="/other-transactions" element={<OtherTransaction />} />
                <Route path="/bank-accounts" element={<BankAccounts />} />
                <Route path="/add-bank-transaction" element={<BankTransaction />} />
                <Route path="/summary" element={<Summary />} />
                <Route path="/about" element={<About />} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </div>
          </div>
        ) : (
          <Routes>
            <Route path="*" element={<Login onLoginSuccess={handleLoginSuccess} />} />
          </Routes>
        )}
      </AuthWrapper>
    </Router>
  );
}

export default App;
