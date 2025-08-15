import { ProgressBar } from "./ProgressBar";

const TopCampaignBarChart = ({topCampaigns}) => {
  return (
    <div className="flex flex-col items-stretch w-full">
  {topCampaigns.map((campaign, index) => (
    <div key={index} className="mb-4 w-full">
      <p className="font-medium text-[#5A738E] mb-1">{campaign.name}</p>
      <ProgressBar value={campaign.value} className="w-full" />
    </div>
  ))}
</div>

  );
};

export default TopCampaignBarChart;