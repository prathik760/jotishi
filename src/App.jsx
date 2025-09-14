import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import EmployeeList from './components/EmployeeList';
import EmployeeDetails from './components/EmployeeDetails';
import PhotoResult from './components/PhotoResult';
import SalaryChart from './components/SalaryChart';
import CityMap from './components/CityMap';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route 
              path="/employees" 
              element={
                <ProtectedRoute>
                  <EmployeeList />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/employee/:id" 
              element={
                <ProtectedRoute>
                  <EmployeeDetails />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/photo-result" 
              element={
                <ProtectedRoute>
                  <PhotoResult />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/salary-chart" 
              element={
                <ProtectedRoute>
                  <SalaryChart />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/city-map" 
              element={
                <ProtectedRoute>
                  <CityMap />
                </ProtectedRoute>
              } 
            />
            <Route path="/" element={<Navigate to="/login" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;