import React from 'react'
import StatsGrid from '../components/StatsGrid'
import NetworkActivityChart from '../../controllers/NetworkActivityChart'
import TopCampaignBarChart from '../../controllers/topCampaignBarChart'
import CampaignBarChart from '../../controllers/CampaignBarChart'
import { campaignVersions, monthlyLeadsData, networkActivityData, niddleData, topCampaigns } from '../../models/dashboardData'
import PiChart from '../../controllers/piChart'
import NiddleChart from '../../controllers/NiddleChart'

function Dashboard() {
    return (
        <div className='flex flex-col gap-4 lg:gap-6'>
            <StatsGrid />
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 lg:gap-6">
                <div className="md:col-span-8 p-2 bg-white rounded-xl shadow-md border border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        Monthly Target vs Achieved – {new Date().getFullYear()}
                    </h2>
                    <NetworkActivityChart networkActivityData={networkActivityData} />
                </div>
                <div className="md:col-span-4 bg-white p-2 rounded-xl shadow-md border border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800 mb-1">
                        Top Campaign Performance
                    </h2>
                    <p className="text-xs text-gray-500 mb-4">
                        Tracking the latest performance metrics across all major platforms — see which campaigns are driving the most impact.
                    </p>

                    <TopCampaignBarChart topCampaigns={topCampaigns} />
                </div>
            </div>

            <div className="grid  grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-6">
                <div className="p-2 bg-white rounded-xl shadow-md border border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        Campaign Performance Overview
                    </h2>
                    <CampaignBarChart campaignVersions={campaignVersions} />
                </div>
                <div className="p-2 bg-white rounded-xl shadow-md border border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        Monthly Leads Overview
                    </h2>
                    <PiChart data={monthlyLeadsData} />
                </div>
                <div className="flex flex-col bg-white gap-1 p-2 rounded-xl shadow-md border border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        Company Performance Overview
                    </h2>
                    <NiddleChart value={niddleData.value} lightColor="#a8dadc" darkColor="#457b9d" />
                    <p className="text-md font-semibold text-gray-700">{niddleData.value}%</p>
                </div>
            </div>
        </div>
    )
}

export default Dashboard