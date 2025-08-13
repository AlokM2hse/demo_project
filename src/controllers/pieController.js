import { pieChartColors } from "../models/chartModel";

export const getPieChartConfig = (labels, data, title) => {
    return {
        type: "pie",
        labels,
        data,
        label: title,
        backgroundColor: pieChartColors,
        options: {
            responsive: true,
            maintainAspectRatio: false, // important for custom height

            plugins: {
                legend: { position: "bottom" },
                title: {
                    display: true,
                    text: title,
                    font: { size: 18, weight: "bold" }
                },
                tooltip: {
                    callbacks: {
                        label: (tooltipItem) => `${tooltipItem.label}: ${tooltipItem.raw}`
                    }
                }
            }
        }
    };
};
