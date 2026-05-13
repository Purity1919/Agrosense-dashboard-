import React from 'react';
import SensorCard from './components/SensorCard';
import './App.css';

function App() {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>AgroSense Dashboard</h1>
        <p>Real-time field monitoring</p>
      </header>
      
      <main className="dashboard-main">
        <div className="sensor-grid">
          <SensorCard 
            name="Soil Moisture" 
            value="45" 
            unit="%" 
            icon="🌱" 
          />
          <SensorCard 
            name="Temperature" 
            value="24" 
            unit="°C" 
            icon="🌡️" 
          />
          <SensorCard 
            name="Humidity" 
            value="60" 
            unit="%" 
            icon="💧" 
          />
        </div>
      </main>
    </div>
  );
}

export default App;
