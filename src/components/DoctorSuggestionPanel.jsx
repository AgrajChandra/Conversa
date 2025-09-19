import React from 'react';
import './DoctorSuggestionPanel.css';
import conIcon1 from '../assets/con-icon1.gif';

const DoctorSuggestionPanel = ({ doctors, onDoctorSelect, selectedDoctorId }) => {
  // Create the default general physician
  const defaultPhysician = {
    id: 'default-general',
    name: 'Dr. General Practitioner',
    specialty: 'General Medicine',
    initials: 'GP'
  };

  // Combine default physician with the provided doctors
  const allDoctors = [defaultPhysician, ...doctors];

  return (
    <div className="doctor-panel">
      <div className="doctor-panel-header">
        Available Specialists
      </div>
      <div className="doctor-list">
        {allDoctors.map((doctor) => (
          <button
            key={doctor.id}
            className={`doctor-item ${selectedDoctorId === doctor.id ? 'active' : ''}`}
            onClick={() => onDoctorSelect(doctor.id)}
          >
            <img src={conIcon1} alt="Doctor Icon" className="doctor-icon" />
            <div className="doctor-info">
              <span className="doctor-name">{doctor.name}</span>
              <span className="doctor-specialty">{doctor.specialty}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DoctorSuggestionPanel;