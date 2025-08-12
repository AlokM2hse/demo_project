import React from 'react'
import { labels, data } from '../../models/data/data'
import ChartComponent from '../../components/chart/ChartComponent'
import usePageMeta from '../../hooks/usePageMeta';

const lineStyle = { width: "100%", maxWidth: "800px", height: "400px", margin: "auto" }

function ChartPage() {
    usePageMeta('chart', '/contact-favicon.png');

  const typeArray = ["line", "bar", "pie", "doughnut" ,"polarArea"]
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* <div className="bg-white p-4 rounded shadow">
        <ChartComponent type="line" labels={labels} data={data} label="line" style={lineStyle}/>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <ChartComponent type="bar" labels={labels} data={data} label="bar" style={lineStyle}/>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <ChartComponent type="pie" labels={labels} data={data} label="pie" style={lineStyle} />
      </div>
      <div className="bg-white p-4 rounded shadow">
        <ChartComponent type="doughnut" labels={labels} data={data} label="doughnut" style={lineStyle} />
      </div> */}

      {
        typeArray.map((type, index) => 
          <div key={index} className="bg-white p-4 rounded shadow">
            <ChartComponent type={type} labels={labels} data={data} label={type} style={lineStyle} />
          </div>
        )
      }
    </div>

  )
}

export default ChartPage