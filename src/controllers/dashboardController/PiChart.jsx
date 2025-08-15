// src/views/components/DeviceUsageChart.jsx
import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const PiChart = ({ data }) => {
  return (
    <div className="flex items-center gap-6">
      <div style={{ width: 150, height: 150 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              fill="#8884d8"
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="ml-6">
        <h3 className="font-semibold text-md mb-2">Top 5</h3>
        <ul>
          {data.map((entry, index) => (
            <li key={index} className="flex items-center text-sm mb-1">
              <span className="w-3 h-3 mr-2" style={{ backgroundColor: entry.color }}></span>
              {entry.name}: {entry.value}%
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PiChart;