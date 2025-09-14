import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from './Headers';
import './EmployeeList.css'
const EmployeeList = () => {
  const { employees } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <Header />
      <div className="container">
        <div className="list-container">
          <div className="list-header">
            <h2>Employee Directory ({employees.length} employees)</h2>
            <div className="action-buttons">
              <button className="btn btn-info" onClick={() => navigate('/salary-chart')}>📊 Salary Chart</button>
              <button className="btn btn-warning" onClick={() => navigate('/city-map')}>🗺️ City Map</button>
            </div>
          </div>

          <div className="table-wrapper">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>#</th><th>Name</th><th>Position</th><th>Office</th><th>Employee ID</th><th>Start Date</th><th>Salary</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, idx) => (
                  <tr key={emp.id} onClick={() => navigate(`/employee/${emp.id}`, { state: { employee: emp } })}>
                    <td>{idx+1}</td>
                    <td><strong>{emp.name}</strong></td>
                    <td>{emp.position}</td>
                    <td><span className="office-badge">{emp.office}</span></td>
                    <td>{emp.employeeId}</td>
                    <td>{emp.startDate}</td>
                    <td className="salary">{emp.salary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="tip-box">
            <p><strong>💡 Pro Tip:</strong> Click on any employee row to view details and capture their photo!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;
