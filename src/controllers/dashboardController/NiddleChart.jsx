import { PieChart, Pie, Cell } from 'recharts';

const RADIAN = Math.PI / 180;

// Needle component
const Needle = ({ value, data, cx, cy, iR, oR, color }) => {
  const total = data.reduce((sum, entry) => sum + entry.value, 0);
  const ang = 180 * (1 - value / total);
  const length = (iR + 2 * oR) / 3;
  const sin = Math.sin(-RADIAN * ang);
  const cos = Math.cos(-RADIAN * ang);
  const r = 5;
  const x0 = cx;
  const y0 = cy;
  const x1 = x0 + r * sin;
  const y1 = y0 - r * cos;
  const x2 = x0 - r * sin;
  const y2 = y0 + r * cos;
  const xp = x0 + length * cos;
  const yp = y0 + length * sin;

  return (
    <>
      <circle cx={x0} cy={y0} r={r} fill={color} stroke="none" />
      <path d={`M${x1} ${y1} L${x2} ${y2} L${xp} ${yp} Z`} fill={color} stroke="none" />
    </>
  );
};

// NiddleChart component
const NiddleChart = ({
  value,
  usedColor = "#83e4d1", // green for Used
  remainingColor = "#e5e7eb",  // gray for Remaining
  width = 350,
  height = 150
}) => {
  const cx = width / 2;
  const cy = height / 1.1; // vertical position for semi-circle
  const iR = 60;
  const oR = 120;

  const chartData = [
    { name: "Used", value },
    { name: "Remaining", value: 100 - value }
  ];

  return (
    <PieChart width={width} height={height}>
      <Pie
        data={chartData}
        cx={cx}
        cy={cy}
        startAngle={180}
        endAngle={0}
        innerRadius={iR}
        outerRadius={oR}
        dataKey="value"
        stroke="none"
      >
        {/* Green for Used */}
        <Cell fill={usedColor} />
        {/* Gray for Remaining */}
        <Cell fill={remainingColor} />
      </Pie>
      {/* Needle aligned with Used */}
      <Needle value={value} data={chartData} cx={cx} cy={cy} iR={iR} oR={oR} color={"#000"} />
    </PieChart>
  );
};

export default NiddleChart;
