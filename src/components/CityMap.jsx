import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Header from '../components/Headers';
import './CityMap.css'

import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const CityMap = () => {
  const { employees } = useAuth();
  const navigate = useNavigate();

  // City coordinates mapping
  const cityCoordinates = {
    'Edinburgh': [55.9533, -3.1883],
    'Tokyo': [35.6762, 139.6503],
    'San Francisco': [37.7749, -122.4194],
    'London': [51.5074, -0.1278],
    'New York': [40.7128, -74.0060],
    'Singapore': [1.3521, 103.8198],
    'Sidney': [-33.8688, 151.2093] // Sydney coordinates
  };

  // Process employee data by city
  const cityData = useMemo(() => {
    const cities = {};
    
    employees.forEach(employee => {
      const city = employee.office;
      if (!cities[city]) {
        cities[city] = {
          name: city,
          coordinates: cityCoordinates[city] || [0, 0],
          employees: [],
          totalEmployees: 0,
          averageSalary: 0,
          positions: []
        };
      }
      
      cities[city].employees.push(employee);
      cities[city].totalEmployees++;
      cities[city].positions.push(employee.position);
    });

    // Calculate average salary for each city
    Object.keys(cities).forEach(cityName => {
      const city = cities[cityName];
      const salaries = city.employees.map(emp => 
        parseInt(emp.salary.replace(/[$,]/g, ''))
      );
      city.averageSalary = salaries.reduce((sum, salary) => sum + salary, 0) / salaries.length;
      city.uniquePositions = [...new Set(city.positions)];
    });

    return Object.values(cities);
  }, [employees]);

  // Find map center (average of all city coordinates)
  const mapCenter = useMemo(() => {
    const validCities = cityData.filter(city => city.coordinates[0] !== 0 && city.coordinates[1] !== 0);
    if (validCities.length === 0) return [40.7128, -74.0060]; // Default to New York
    
    const avgLat = validCities.reduce((sum, city) => sum + city.coordinates[0], 0) / validCities.length;
    const avgLng = validCities.reduce((sum, city) => sum + city.coordinates[1], 0) / validCities.length;
    return [avgLat, avgLng];
  }, [cityData]);

  // Custom icon based on number of employees
  const getMarkerIcon = (employeeCount) => {
    const size = Math.min(Math.max(employeeCount * 5 + 20, 25), 50);
    return L.divIcon({
      className: 'custom-marker',
      html: `<div style="
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: 3px solid white;
        border-radius: 50%;
        width: ${size}px;
        height: ${size}px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: ${Math.max(size/3, 10)}px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.3);
      ">${employeeCount}</div>`,
      iconSize: [size, size],
      iconAnchor: [size/2, size/2]
    });
  };

  return (
    <div>
      <Header />
      <div className="container">
        <div className="map-container">
          <div className="map-header">
            <h2>🗺️ Global Office Locations</h2>
            <p style={{ color: '#666', fontSize: '16px', marginTop: '10px' }}>
              Interactive map showing employee distribution across different office locations
            </p>
          </div>

          {/* City Statistics Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '15px', 
            marginBottom: '30px' 
          }}>
            {cityData.map((city, index) => (
              <div key={city.name} style={{
                padding: '15px',
                background: `linear-gradient(135deg, ${[
                  '#667eea', '#28a745', '#ffc107', '#dc3545', 
                  '#6f42c1', '#fd7e14', '#e91e63'
                ][index % 7]} 0%, ${[
                  '#764ba2', '#20c997', '#fd7e14', '#e91e63',
                  '#9c27b0', '#f57c00', '#ad1457'
                ][index % 7]} 100%)`,
                color: 'white',
                borderRadius: '12px',
                textAlign: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>{city.name}</h4>
                <p style={{ margin: '0', fontSize: '20px', fontWeight: 'bold' }}>
                  {city.totalEmployees} employees
                </p>
                <p style={{ margin: '5px 0 0 0', fontSize: '12px', opacity: '0.9' }}>
                  Avg: ${Math.round(city.averageSalary).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div className="map-wrapper">
            <MapContainer 
              center={mapCenter} 
              zoom={2} 
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {cityData.map((city) => (
                city.coordinates[0] !== 0 && city.coordinates[1] !== 0 && (
                  <Marker 
                    key={city.name}
                    position={city.coordinates}
                    icon={getMarkerIcon(city.totalEmployees)}
                  >
                    <Popup>
                      <div style={{ minWidth: '250px' }}>
                        <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>
                          📍 {city.name}
                        </h3>
                        <p style={{ margin: '5px 0', fontSize: '14px' }}>
                          <strong>Total Employees:</strong> {city.totalEmployees}
                        </p>
                        <p style={{ margin: '5px 0', fontSize: '14px' }}>
                          <strong>Average Salary:</strong> ${Math.round(city.averageSalary).toLocaleString()}
                        </p>
                        <p style={{ margin: '5px 0', fontSize: '14px' }}>
                          <strong>Positions:</strong> {city.uniquePositions.slice(0, 3).join(', ')}
                          {city.uniquePositions.length > 3 && ` +${city.uniquePositions.length - 3} more`}
                        </p>
                        
                        <div style={{ marginTop: '10px', maxHeight: '150px', overflowY: 'auto' }}>
                          <strong style={{ fontSize: '12px', color: '#666' }}>Employees:</strong>
                          {city.employees.slice(0, 5).map(emp => (
                            <div key={emp.id} style={{ 
                              fontSize: '12px', 
                              padding: '2px 0', 
                              borderBottom: '1px solid #eee' 
                            }}>
                              {emp.name} - {emp.position}
                            </div>
                          ))}
                          {city.employees.length > 5 && (
                            <div style={{ fontSize: '12px', color: '#666', fontStyle: 'italic' }}>
                              +{city.employees.length - 5} more employees
                            </div>
                          )}
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                )
              ))}
            </MapContainer>
          </div>

          {/* Map Legend */}
          <div style={{ 
            marginTop: '20px', 
            padding: '20px', 
            background: '#f8f9fa', 
            borderRadius: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            <div>
              <h4 style={{ margin: '0 0 5px 0', color: '#333' }}>Map Legend</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '14px', color: '#666' }}>
                  🔵 Marker size indicates number of employees
                </span>
                <span style={{ fontSize: '14px', color: '#666' }}>
                  📍 Click markers for detailed information
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <div style={{ 
                padding: '5px 10px', 
                background: '#667eea', 
                color: 'white', 
                borderRadius: '15px', 
                fontSize: '12px' 
              }}>
                Total Cities: {cityData.length}
              </div>
              <div style={{ 
                padding: '5px 10px', 
                background: '#28a745', 
                color: 'white', 
                borderRadius: '15px', 
                fontSize: '12px' 
              }}>
                Total Employees: {employees.length}
              </div>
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

export default CityMap;