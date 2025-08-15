import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

const NetworkActivityChart = ({networkActivityData}) => {
  return (
    <div style={{ width: '100%', height:350 }}>
      <ResponsiveContainer>
        <AreaChart
          data={networkActivityData}
          margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            {/* Target  */}
            <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#9ABCC3" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#9ABCC3" stopOpacity={0.2} />
            </linearGradient>

            {/* Achieved  */}
            <linearGradient id="colorAchieved" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#A8E3D7" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#A8E3D7" stopOpacity={0.2} />
            </linearGradient>
          </defs>

          <XAxis dataKey="name" stroke="#BDBDBD" />
          <YAxis
            stroke="#BDBDBD"
            tickCount={8}
            interval={0}
            tickFormatter={(value) => value}
          />
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <Tooltip />
          <Legend
            verticalAlign="top"
            align="center"
            iconType="circle"
            wrapperStyle={{ paddingBottom: '10px' }}
          />

          {/* Achieved */}
          <Area
            name="Achieved"
            type="monotone"
            dataKey="achieved"
            stroke="#A8E3D7"
            fillOpacity={1}
            fill="url(#colorAchieved)"
          />

          {/* Target */}
          <Area
            name="Target"
            type="monotone"
            dataKey="target"
            stroke="#9ABCC3"
            fillOpacity={1}
            fill="url(#colorTarget)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default NetworkActivityChart;
