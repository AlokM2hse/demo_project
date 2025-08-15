export const ProgressBar = ({ value }) => (
  <div className="w-full bg-gray-200 rounded-full h-2.5">
    <div className="bg-[#A8E3D7] h-2.5 rounded-full" style={{ width: `${value}%` }}></div>
  </div>
);