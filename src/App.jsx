import React from 'react';
import SensorCard from './components/SensorCard';
import SoilMoistureChart from './components/SoilMoistureChart';
import { useAdafruitFeed } from './hooks/useAdafruitFeed';
import './App.css';

function App() {
  const { readings, latest, loading, error, isSimulated } = useAdafruitFeed(10_000);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>AgroSense Dashboard</h1>
        <p>Real-time field monitoring</p>
      </header>

      <main className="dashboard-main">
        {/* ── Mode indicator ── */}
        {isSimulated && (
          <div className="status-banner status-info">
            <span className="status-icon">📡</span>
            <div>
              <strong>Simulated Mode</strong>
              <p>Using random data. Add Adafruit IO credentials to .env for live sensor readings.</p>
            </div>
          </div>
        )}

        {/* ── Error Banner (only in live mode) ── */}
        {!isSimulated && error && (
          <div className="status-banner status-error">
            <span className="status-icon">⚠️</span>
            <div>
              <strong>Connection Error</strong>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* ── Loading State ── */}
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p className="loading-text">Connecting to Adafruit IO…</p>
            <p className="loading-subtext">Fetching your soil-moisture feed</p>
          </div>
        ) : (
          <>
            <div className="sensor-grid">
              <SensorCard
                name="Soil Moisture"
                value={latest !== null ? String(latest) : '--'}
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

            {readings.length > 0 && (
              <SoilMoistureChart data={readings} />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
