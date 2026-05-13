import React from 'react';
import './SensorCard.css';

const SensorCard = ({ name, value, unit, icon }) => {
  return (
    <div className="sensor-card">
      <div className="sensor-icon">{icon}</div>
      <div className="sensor-details">
        <h3 className="sensor-name">{name}</h3>
        <div className="sensor-value-container">
          <span className="sensor-value">{value}</span>
          <span className="sensor-unit">{unit}</span>
        </div>
      </div>
    </div>
  );
};

export default SensorCard;
