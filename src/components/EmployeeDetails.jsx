import React, { useRef, useCallback, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Header from './Headers';

const EmployeeDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { employees, setCapturedPhoto } = useAuth();
  
  const [isCapturing, setIsCapturing] = useState(false);
  const [stream, setStream] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Get employee data from location state or find by id
  const employee = location.state?.employee || employees.find(emp => emp.id === parseInt(id));

  const startCamera = useCallback(async () => {
    try {
      setIsCapturing(true);
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please ensure you have granted camera permissions.');
      setIsCapturing(false);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsCapturing(false);
  }, [stream]);

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0);
      
      const imageDataUrl = canvas.toDataURL('image/jpeg', 0.8);
      setCapturedPhoto({
        imageUrl: imageDataUrl,
        employee: employee,
        timestamp: new Date().toISOString()
      });
      
      stopCamera();
      navigate('/photo-result');
    }
  }, [employee, setCapturedPhoto, stopCamera, navigate]);

  if (!employee) {
    return (
      <div>
        <Header />
        <div className="container">
          <div className="details-container">
            <h2>Employee not found</h2>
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
        <div className="details-container">
          <div className="details-header">
            <h2>Employee Details</h2>
            <button className="btn btn-secondary" onClick={() => navigate('/employees')}>
              ← Back to List
            </button>
          </div>

          <div className="employee-details">
            <div className="detail-item">
              <label>Full Name:</label>
              <span>{employee.name}</span>
            </div>
            <div className="detail-item">
              <label>Position:</label>
              <span>{employee.position}</span>
            </div>
            <div className="detail-item">
              <label>Office Location:</label>
              <span>{employee.office}</span>
            </div>
            <div className="detail-item">
              <label>Employee ID:</label>
              <span>{employee.employeeId}</span>
            </div>
            <div className="detail-item">
              <label>Start Date:</label>
              <span>{employee.startDate}</span>
            </div>
            <div className="detail-item">
              <label>Annual Salary:</label>
              <span style={{ color: '#28a745', fontWeight: 'bold', fontSize: '20px' }}>
                {employee.salary}
              </span>
            </div>
          </div>

          <div className="camera-container">
            <h3 style={{ marginBottom: '20px', textAlign: 'center' }}>
              📸 Employee Photo Capture
            </h3>
            
            {!isCapturing ? (
              <div style={{ textAlign: 'center' }}>
                <p style={{ marginBottom: '20px', color: '#666' }}>
                  Capture a photo of {employee.name} using your camera
                </p>
                <button className="btn btn-success capture-button" onClick={startCamera}>
                  📷 Start Camera
                </button>
              </div>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="camera-preview"
                />
                <div style={{ marginTop: '20px' }}>
                  <button className="btn btn-success capture-button" onClick={capturePhoto}>
                    📸 Capture Photo
                  </button>
                  <button 
                    className="btn btn-secondary" 
                    onClick={stopCamera}
                    style={{ marginLeft: '10px' }}
                  >
                    ❌ Cancel
                  </button>
                </div>
              </div>
            )}
            
            <canvas ref={canvasRef} style={{ display: 'none' }} />
          </div>

          <div style={{ 
            marginTop: '30px', 
            padding: '20px', 
            background: '#e3f2fd', 
            borderRadius: '10px',
            borderLeft: '4px solid #2196f3'
          }}>
            <h4 style={{ marginBottom: '10px', color: '#1976d2' }}>
              📋 Employee Summary
            </h4>
            <p style={{ margin: '5px 0', color: '#555' }}>
              <strong>{employee.name}</strong> has been working as a <strong>{employee.position}</strong> 
              in our <strong>{employee.office}</strong> office since <strong>{employee.startDate}</strong>.
            </p>
            <p style={{ margin: '5px 0', color: '#555' }}>
              Employee ID: <strong>{employee.employeeId}</strong> | 
              Annual Compensation: <strong>{employee.salary}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
