import { statsData } from "@/models/dashboardData";
import StatsCard from "./StatsCard";

const StatsGrid = () => {
  return (
    <div className="grid gap-2 lg:gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-3 lg:mt-0">
      {statsData.map((stat) => (
        <StatsCard
          key={stat.id}
          title={stat.title}
          value={stat.value}
          color={stat.color}
          path={stat.path}
          icon={stat.icon}
        />
      ))}
    </div>
  );
};

export default StatsGrid;
