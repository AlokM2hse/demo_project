import { ProgressBar } from "./ProgressBar";

const CampaignBarChart = ({campaignVersions}) => {
  return (
    <div className='flex flex-col items-stretch w-full gap-1'>
      {campaignVersions.map((item, index) => (
        <div key={index} className="flex items-center mb-3 gap-3">
          <span className="w-16 text-sm">{item.version}</span>
          <ProgressBar value={item.usage} />
          <span className="w-12 text-right text-sm font-semibold">{item.count}</span>
        </div>
      ))}
    </div>
  );
};

export default CampaignBarChart;