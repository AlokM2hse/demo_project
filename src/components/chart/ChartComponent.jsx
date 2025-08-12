import React, { useRef, useEffect } from "react";
import Chart from "chart.js/auto";

const ChartComponent = ({ type, labels, data, label, style }) => {
  const canvasRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    chartInstanceRef.current = new Chart(ctx, {
      type,
      data: {
        labels,
        datasets: [
          {
            label,
            data,
            backgroundColor: [
              "#4F46E5",
              "#22C55E",
              "#F97316",
              "#E11D48",
              "#06B6D4",
              "#FACC15",
              "#9333EA"
            ],
            borderColor: "#4F46E5",
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false, // important for custom height
        plugins: {
          legend: { position: "top" },
          title: {
            display: true,
            text: `${label} Chart`,
            font: { size: 18, weight: "bold" }
          }
        },
        scales:
          type !== "pie" && type !== "doughnut"
            ? { y: { beginAtZero: true } }
            : {}
      }
    });

    return () => {
      chartInstanceRef.current.destroy();
    };
  }, [type, labels, data, label]);

  // Set size here with style
  return (
    <div style={{ width: "100%" }}>
      <canvas ref={canvasRef} style={style} />
    </div>
  );
};

export default ChartComponent;
