import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import Header from './Headers';
import './SalaryChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const SalaryChart = () => {
  const { employees } = useAuth();
  const navigate = useNavigate();

  // Get first 10 employees for the chart
  const first10Employees = employees.slice(0, 10);
  
  // Process salary data
  const chartData = {
    labels: first10Employees.map(emp => emp.name.split(' ')[0]), // First name only for better display
    datasets: [
      {
        label: 'Annual Salary (USD)',
        data: first10Employees.map(emp => {
          // Remove $ and commas, convert to number
          const salaryString = emp.salary.replace(/[$,]/g, '');
          return parseInt(salaryString);
        }),
        backgroundColor: [
          'rgba(102, 126, 234, 0.8)',
          'rgba(118, 75, 162, 0.8)',
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 205, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)',
          'rgba(255, 159, 64, 0.8)',
          'rgba(199, 199, 199, 0.8)',
          'rgba(83, 102, 255, 0.8)'
        ],
        borderColor: [
          'rgba(102, 126, 234, 1)',
          'rgba(118, 75, 162, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 205, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)',
          'rgba(199, 199, 199, 1)',
          'rgba(83, 102, 255, 1)'
        ],
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 14,
            weight: 'bold'
          },
          color: '#333'
        }
      },
      title: {
        display: true,
        text: 'Top 10 Employee Salaries Comparison',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#333',
        padding: 20
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 1,
        callbacks: {
          label: function(context) {
            const employee = first10Employees[context.dataIndex];
            return [
              `Salary: $${context.parsed.y.toLocaleString()}`,
              `Position: ${employee.position}`,
              `Office: ${employee.office}`
            ];
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + (value / 1000) + 'k';
          },
          font: {
            size: 12
          },
          color: '#666'
        },
        grid: {
          color: 'rgba(200, 200, 200, 0.3)'
        }
      },
      x: {
        ticks: {
          font: {
            size: 12
          },
          color: '#666',
          maxRotation: 45
        },
        grid: {
          display: false
        }
      }
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart'
    }
  };

  // Calculate statistics
  const salaries = first10Employees.map(emp => parseInt(emp.salary.replace(/[$,]/g, '')));
  const averageSalary = salaries.reduce((sum, salary) => sum + salary, 0) / salaries.length;
  const maxSalary = Math.max(...salaries);
  const minSalary = Math.min(...salaries);
  const highestPaid = first10Employees.find(emp => parseInt(emp.salary.replace(/[$,]/g, '')) === maxSalary);
  const lowestPaid = first10Employees.find(emp => parseInt(emp.salary.replace(/[$,]/g, '')) === minSalary);

  return (
    <div>
      <Header />
      <div className="container">
        <div className="chart-container">
          <div className="chart-header">
            <h2>📊 Employee Salary Analysis</h2>
            <p style={{ color: '#666', fontSize: '16px', marginTop: '10px' }}>
              Comparative analysis of annual salaries for the first 10 employees
            </p>
          </div>

          <div className="chart-wrapper">
            <Bar data={chartData} options={options} />
          </div>

          {/* Statistics Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '20px', 
            marginTop: '30px' 
          }}>
            <div style={{
              padding: '20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              borderRadius: '15px',
              textAlign: 'center'
            }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>Average Salary</h3>
              <p style={{ margin: '0', fontSize: '24px', fontWeight: 'bold' }}>
                ${averageSalary.toLocaleString()}
              </p>
            </div>

            <div style={{
              padding: '20px',
              background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
              color: 'white',
              borderRadius: '15px',
              textAlign: 'center'
            }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>Highest Paid</h3>
              <p style={{ margin: '0', fontSize: '16px', fontWeight: 'bold' }}>
                {highestPaid.name}
              </p>
              <p style={{ margin: '5px 0 0 0', fontSize: '20px', fontWeight: 'bold' }}>
                ${maxSalary.toLocaleString()}
              </p>
            </div>

            <div style={{
              padding: '20px',
              background: 'linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)',
              color: 'white',
              borderRadius: '15px',
              textAlign: 'center'
            }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>Lowest Paid</h3>
              <p style={{ margin: '0', fontSize: '16px', fontWeight: 'bold' }}>
                {lowestPaid.name}
              </p>
              <p style={{ margin: '5px 0 0 0', fontSize: '20px', fontWeight: 'bold' }}>
                ${minSalary.toLocaleString()}
              </p>
            </div>

            <div style={{
              padding: '20px',
              background: 'linear-gradient(135deg, #dc3545 0%, #e91e63 100%)',
              color: 'white',
              borderRadius: '15px',
              textAlign: 'center'
            }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>Salary Range</h3>
              <p style={{ margin: '0', fontSize: '20px', fontWeight: 'bold' }}>
                ${(maxSalary - minSalary).toLocaleString()}
              </p>
              <p style={{ margin: '5px 0 0 0', fontSize: '14px', opacity: '0.9' }}>
                Difference
              </p>
            </div>
          </div>

          {/* Employee Details Table */}
          <div style={{ marginTop: '40px' }}>
            <h3 style={{ marginBottom: '20px', color: '#333' }}>📋 Top 10 Employee Details</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="employee-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Name</th>
                    <th>Position</th>
                    <th>Office</th>
                    <th>Salary</th>
                  </tr>
                </thead>
                <tbody>
                  {first10Employees
                    .sort((a, b) => parseInt(b.salary.replace(/[$,]/g, '')) - parseInt(a.salary.replace(/[$,]/g, '')))
                    .map((employee, index) => (
                    <tr key={employee.id}>
                      <td>
                        <span style={{
                          background: index < 3 ? '#ffd700' : '#e9ecef',
                          color: index < 3 ? '#000' : '#666',
                          padding: '4px 8px',
                          borderRadius: '50%',
                          fontWeight: 'bold',
                          fontSize: '12px'
                        }}>
                          {index + 1}
                        </span>
                      </td>
                      <td><strong>{employee.name}</strong></td>
                      <td>{employee.position}</td>
                      <td>{employee.office}</td>
                      <td style={{ color: '#28a745', fontWeight: 'bold' }}>
                        {employee.salary}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button className="btn btn-secondary" onClick={() => navigate('/employees')}>
              ← Back to Employee List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalaryChart;