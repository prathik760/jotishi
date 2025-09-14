import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Headers.css';

const Header = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-content">
        <h1>🏢 Employee Management System</h1>
        <nav className="nav-buttons">
          <button 
            className="btn btn-info" 
            onClick={() => navigate('/employees')}
          >
            👥 Employees
          </button>
          <button 
            className="btn btn-warning" 
            onClick={() => navigate('/salary-chart')}
          >
            📊 Charts
          </button>
          <button 
            className="btn btn-success" 
            onClick={() => navigate('/city-map')}
          >
            🗺️ Map
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={handleLogout}
          >
            🚪 Logout
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
