import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function EnvironmentChart({ rawData }) {
  let chartData = [];

  if (rawData && rawData.time) {
    const length = rawData.time.length;
    const start = Math.max(0, length - 8);

    for (let i = start; i < length; i++) {
      const timeLabel = rawData.time[i]?.split('T')[1] || "00:00";
      chartData.push({
        time: timeLabel,
        "PM 2.5": rawData.pm2_5[i] || 12,
        "AQI": rawData.us_aqi[i] || 30,
      });
    }
  } else {
    chartData = [
      { time: '02:00', "PM 2.5": 14, "AQI": 38 },
      { time: '03:00', "PM 2.5": 12, "AQI": 35 },
      { time: '04:00', "PM 2.5": 15, "AQI": 42 },
      { time: '05:00', "PM 2.5": 18, "AQI": 48 },
      { time: '06:00', "PM 2.5": 13, "AQI": 36 },
      { time: '07:00', "PM 2.5": 11, "AQI": 32 },
      { time: '08:00', "PM 2.5": 14, "AQI": 40 },
      { time: '09:00', "PM 2.5": 16, "AQI": 45 },
    ];
  }

  return (
    <>
      <h5 className="text-purple mb-4 font-monospace">// ATMOSPHERIC LAYER DENSITY ANALYSIS (HISTORICAL)</h5>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d2d3d" />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip contentStyle={{ backgroundColor: '#1e1e2e', borderColor: '#a855f7', color: '#fff' }} />
            <Area type="monotone" dataKey="AQI" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorAqi)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}