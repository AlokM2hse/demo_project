import { lineChartColors } from "../models/chartModel";

export const getLineChartConfig = (labels, data, title) => {
  return {
    type: "line",
    labels,
    data,
    label: title,
    backgroundColor: lineChartColors[0],
    borderColor: lineChartColors[0],
    fill: false,
    tension: 0.3, // smooth line
    options: {
      responsive: true,
      maintainAspectRatio: false, // important for custom height

      plugins: {
        legend: { position: "top" },
        title: {
          display: true,
          text: title,
          font: { size: 18, weight: "bold" }
        }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  };
};
