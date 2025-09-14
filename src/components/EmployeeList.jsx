import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from './Headers';
import './EmployeeList.css'
const EmployeeList = () => {
  const { employees } = useAuth();
  const navigate = useNavigate();

  const handleEmployeeClick = (employee) => {
    navigate(`/employee/${employee.id}`, { state: { employee } });
  };

  const handleSalaryChart = () => {
    navigate('/salary-chart');
  };

  const handleCityMap = () => {
    navigate('/city-map');
  };

  return (
    <div>
      <Header />
      <div className="container">
        <div className="list-container">
          <div className="list-header">
            <h2>Employee Directory ({employees.length} employees)</h2>
            <div className="action-buttons">
              <button className="btn btn-info" onClick={handleSalaryChart}>
                📊 Salary Chart
              </button>
              <button className="btn btn-warning" onClick={handleCityMap}>
                🗺️ City Map
              </button>
            </div>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table className="employee-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Position</th>
                  <th>Office</th>
                  <th>Employee ID</th>
                  <th>Start Date</th>
                  <th>Salary</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee, index) => (
                  <tr 
                    key={employee.id} 
                    onClick={() => handleEmployeeClick(employee)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>{index + 1}</td>
                    <td>
                      <strong>{employee.name}</strong>
                    </td>
                    <td>{employee.position}</td>
                    <td>
                      <span style={{ 
                        padding: '4px 8px', 
                        background: '#e9ecef', 
                        borderRadius: '12px', 
                        fontSize: '12px',
                        fontWeight: '500'
                      }}>
                        {employee.office}
                      </span>
                    </td>
                    <td>{employee.employeeId}</td>
                    <td>{employee.startDate}</td>
                    <td>
                      <span style={{ 
                        color: '#28a745', 
                        fontWeight: '600' 
                      }}>
                        {employee.salary}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div style={{ 
            marginTop: '30px', 
            padding: '20px', 
            background: '#f8f9fa', 
            borderRadius: '10px',
            textAlign: 'center',
            color: '#666'
          }}>
            <p><strong>💡 Pro Tip:</strong> Click on any employee row to view detailed information and capture their photo!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;
