import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n';
import './App.css';

// Context
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Components
import Navbar from './components/common/Navbar';
import LanguageToggle from './components/common/LanguageToggle';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import FarmerDashboard from './components/dashboard/FarmerDashboard';
import CustomerDashboard from './components/dashboard/CustomerDashboard';
import ProcessorDashboard from './components/dashboard/ProcessorDashboard';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import ProductDetail from './pages/ProductDetail';
import Profile from './pages/Profile';

function AppContent() {
  const { user, loading } = useAuth();
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-gray-700">{t('loading')}...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/dashboard" />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={
          user ? (
            user.role === 'farmer' ? <FarmerDashboard /> :
            user.role === 'processor' ? <ProcessorDashboard /> :
            <CustomerDashboard />
          ) : <Navigate to="/login" />
        } />
        
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
        
        {/* 404 Route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <div className="fixed top-4 right-4 z-50">
            <LanguageToggle />
          </div>
          <main className="pt-16">
            <AppContent />
          </main>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;