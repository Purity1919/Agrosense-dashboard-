import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
} from 'recharts';
import './SoilMoistureChart.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">Reading #{label}</p>
        <p className="chart-tooltip-value">
          {payload[0].value}
          <span className="chart-tooltip-unit">%</span>
        </p>
      </div>
    );
  }
  return null;
};

const SoilMoistureChart = ({ data }) => {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <div className="chart-title-group">
          <span className="chart-icon">📊</span>
          <div>
            <h2 className="chart-title">Soil Moisture Trend</h2>
            <p className="chart-subtitle">Last 20 readings · updates every 10s</p>
          </div>
        </div>
        <div className="chart-live-badge">
          <span className="chart-live-dot"></span>
          LIVE
        </div>
      </div>

      <div className="chart-body">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f2fe" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00f2fe" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00f2fe" />
                <stop offset="100%" stopColor="#4facfe" />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.06)"
              vertical={false}
            />
            <XAxis
              dataKey="index"
              stroke="#4a5568"
              tick={{ fill: '#718096', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              stroke="#4a5568"
              tick={{ fill: '#718096', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              tickLine={false}
              tickFormatter={(val) => `${val}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="moisture"
              stroke="url(#lineGradient)"
              strokeWidth={3}
              dot={{
                fill: '#0f172a',
                stroke: '#00f2fe',
                strokeWidth: 2,
                r: 4,
              }}
              activeDot={{
                fill: '#00f2fe',
                stroke: '#fff',
                strokeWidth: 2,
                r: 6,
              }}
              isAnimationActive={true}
              animationDuration={500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SoilMoistureChart;
