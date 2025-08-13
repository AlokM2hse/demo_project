import { barChartColors } from "../models/chartModel";

export const getBarChartConfig = (labels, data, title) => {
  return {
    type: "bar",
    labels,
    data,
    label: title,
    backgroundColor: barChartColors,
    borderColor: "#4F46E5",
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
