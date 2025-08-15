import { Link } from "react-router-dom";

const StatsCard = ({ title, value, color, path, icon: Icon }) => {
  return (
    <Link
      to={path}
      className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
    >
      <div className={`w-14 h-14 flex items-center justify-center rounded-full text-white ${color}`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h3 className="text-2xl font-semibold text-gray-800">{value}</h3>
      </div>
    </Link>
  );
};

export default StatsCard;
