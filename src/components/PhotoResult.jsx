import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from './Headers';
import './PhotoResult.css';

const PhotoResult = () => {
  const { capturedPhoto } = useAuth();
  const navigate = useNavigate();

  const downloadPhoto = () => {
    if (capturedPhoto) {
      const link = document.createElement('a');
      link.href = capturedPhoto.imageUrl;
      link.download = `${capturedPhoto.employee.name.replace(/\s+/g, '_')}_photo_${new Date().getTime()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const retakePhoto = () => {
    navigate(`/employee/${capturedPhoto.employee.id}`, { 
      state: { employee: capturedPhoto.employee } 
    });
  };

  if (!capturedPhoto) {
    return (
      <div>
        <Header />
        <div className="container">
          <div className="photo-result-container">
            <h2>No Photo Available</h2>
            <p>No photo has been captured yet.</p>
            <button className="btn" onClick={() => navigate('/employees')}>
              Back to Employee List
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="container">
        <div className="photo-result-container">
          <h2>📸 Photo Captured Successfully!</h2>
          
          <div style={{ 
            marginBottom: '20px', 
            padding: '15px', 
            background: '#f8f9fa', 
            borderRadius: '10px',
            textAlign: 'left'
          }}>
            <h3 style={{ marginBottom: '10px', color: '#333' }}>Employee Information:</h3>
            <p><strong>Name:</strong> {capturedPhoto.employee.name}</p>
            <p><strong>Position:</strong> {capturedPhoto.employee.position}</p>
            <p><strong>Office:</strong> {capturedPhoto.employee.office}</p>
            <p><strong>Photo Captured:</strong> {new Date(capturedPhoto.timestamp).toLocaleString()}</p>
          </div>

          <img 
            src={capturedPhoto.imageUrl} 
            alt={`Photo of ${capturedPhoto.employee.name}`}
            className="captured-photo"
          />

          <div style={{ marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-success" onClick={downloadPhoto}>
              💾 Download Photo
            </button>
            <button className="btn btn-warning" onClick={retakePhoto}>
              🔄 Retake Photo
            </button>
            <button 
              className="btn btn-info" 
              onClick={() => navigate(`/employee/${capturedPhoto.employee.id}`, { 
                state: { employee: capturedPhoto.employee } 
              })}
            >
              👤 View Employee Details
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/employees')}>
              📋 Back to Employee List
            </button>
          </div>

          <div style={{ 
            marginTop: '30px', 
            padding: '20px', 
            background: '#d4edda', 
            borderRadius: '10px',
            borderLeft: '4px solid #28a745'
          }}>
            <h4 style={{ marginBottom: '10px', color: '#155724' }}>
              ✅ Photo Capture Complete
            </h4>
            <p style={{ margin: '0', color: '#155724' }}>
              The photo has been successfully captured and is ready for download. 
              You can retake the photo if needed or navigate back to continue managing employees.
            </p>
          </div>

          <div style={{ 
            marginTop: '20px', 
            padding: '15px', 
            background: '#fff3cd', 
            borderRadius: '10px',
            borderLeft: '4px solid #ffc107',
            fontSize: '14px'
          }}>
            <p style={{ margin: '0', color: '#856404' }}>
              <strong>💡 Tip:</strong> Photos are captured at high resolution and stored locally in your browser. 
              Use the download button to save the photo to your device.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoResult;