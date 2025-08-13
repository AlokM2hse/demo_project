import React, { useRef, useEffect } from "react";
import Chart from "chart.js/auto";

const ChartComponent = ({ type, labels, data, label, backgroundColor, borderColor, fill, tension, options, style }) => {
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
                        backgroundColor,
                        borderColor,
                        borderWidth: 2,
                        fill,
                        tension
                    }
                ]
            },
            options
        });

        return () => {
            chartInstanceRef.current.destroy();
        };
    }, [type, labels, data, label, backgroundColor, borderColor, fill, tension, options]);

    return (
        <div style={{ width: "100%" }}>
            <canvas ref={canvasRef} style={style} />
        </div>
    );
};

export default ChartComponent;
