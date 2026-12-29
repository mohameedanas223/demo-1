import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { lapTimeData } from '../data/lapData';

const formatLapTime = (seconds) => {
  if (!seconds) return '';
  const mins = Math.floor(seconds / 60);
  const secs = (seconds % 60).toFixed(3);
  return `${mins}:${secs.padStart(6, '0')}`;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-f1-dark border border-f1-border-light p-3 rounded shadow-xl font-mono text-sm">
        <p className="text-f1-text-secondary mb-2 border-b border-f1-border pb-1">Lap {label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex justify-between gap-4 items-center mb-1">
            <span style={{ color: entry.color }} className="uppercase tracking-wider">{entry.name}:</span>
            <span className="text-f1-text font-bold">{formatLapTime(entry.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const PerformanceChart = () => {
  return (
    <div className="glass-card p-4 sm:p-6 flex flex-col gap-4 w-full max-w-full overflow-hidden">
      <div className="flex flex-col border-b border-f1-border-light pb-4">
        <h2 className="text-xl font-bold text-f1-text tracking-wider uppercase border-l-4 border-f1-red pl-3">
          Lap Time Analysis
        </h2>
        <span className="text-sm text-f1-text-secondary mt-1 ml-4">Baku City Circuit</span>
      </div>

      <div className="h-[300px] md:h-[400px] w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={lapTimeData}
            margin={{ top: 5, right: 15, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
            <XAxis 
              dataKey="lap" 
              stroke="#666" 
              tick={{ fill: '#ccc', fontSize: 11, fontFamily: 'monospace' }}
              tickMargin={8}
              minTickGap={16}
            />
            <YAxis 
              stroke="#666" 
              tick={{ fill: '#ccc', fontSize: 11, fontFamily: 'monospace' }}
              domain={['auto', 'auto']}
              tickFormatter={formatLapTime}
              reversed={true}
              width={68}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />
            <Line 
              type="monotone" 
              dataKey="verstappen" 
              name="Verstappen" 
              stroke="#3671C6" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, fill: "#3671C6", stroke: "#fff", strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="russell" 
              name="Russell" 
              stroke="#27F4D2" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, fill: "#27F4D2", stroke: "#fff", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceChart;
