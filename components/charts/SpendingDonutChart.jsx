"use client";
import React, { useState, useMemo } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  RadialLinearScale,
  CategoryScale,
} from "chart.js";
import { Doughnut, Pie, PolarArea } from "react-chartjs-2";

// Register ChartJS elements
ChartJS.register(ArcElement, Tooltip, Legend, RadialLinearScale, CategoryScale);

const TYPES = [
  { key: "donut",  label: "Donut"  },
  { key: "pie",    label: "Pie"    },
  { key: "radial", label: "Radial" },
];

const RAW_DATA = [
  { category: "Gold & Jewelry", pct: 29, color: "#EF9F27" },
  { category: "Entertainment",  pct: 27, color: "#D85A30" },
  { category: "Shopping",       pct: 19, color: "#E24B4A" },
  { category: "Rent & EMI",     pct: 14, color: "#1366D9" },
  { category: "Bills & Maid",   pct: 6,  color: "#1B8C5A" },
  { category: "Transport",      pct: 5,  color: "#9CA3AF" },
];

export function SpendingDonutChart() {
  const [type, setType] = useState("donut");

  const chartData = useMemo(() => ({
    labels: RAW_DATA.map(d => d.category),
    datasets: [{
      data: RAW_DATA.map(d => d.pct),
      backgroundColor: RAW_DATA.map(d => d.color),
      borderColor: "transparent",
      hoverOffset: 15,
      spacing: type === "donut" ? 5 : 0,
    }],
  }), [type]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(17,24,39,0.95)",
        titleFont: { size: 13, weight: "bold", family: "Inter" },
        bodyFont: { size: 12, family: "Inter" },
        padding: 12,
        cornerRadius: 12,
        displayColors: true,
        callbacks: {
          label: (context) => ` ${context.label}: ${context.raw}%`
        }
      }
    },
    cutout: type === "donut" ? "65%" : "0%",
  };

  const renderChart = () => {
    switch (type) {
      case "pie":    return <Pie data={chartData} options={options} />;
      case "radial": return <PolarArea data={chartData} options={options} />;
      default:       return <Doughnut data={chartData} options={options} />;
    }
  };

  return (
    <div className="rounded-2xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <div>
          <h3 className="font-semibold text-sm" style={{ color: "var(--text)" }}>Spending Breakdown</h3>
          <p className="text-[11px] mt-0.5" style={{ color: "var(--muted)" }}>Category Distribution</p>
        </div>
        <div className="flex items-center gap-0.5 p-1 rounded-xl" style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}>
          {TYPES.map(({ key, label }) => (
            <button key={key} onClick={() => setType(key)}
              className="px-3 py-1 rounded-lg text-[11px] font-semibold transition-all"
              style={{ background: type === key ? "var(--surface)" : "transparent", color: type === key ? "var(--accent)" : "var(--muted)" }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center">
        <div className="relative w-full h-[160px] md:w-[160px]">
          {renderChart()}
        </div>
        <div className="flex flex-col gap-2 flex-1 w-full">
          {RAW_DATA.map((d) => (
            <div key={d.category} className="flex items-center justify-between gap-3 group">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                <span className="text-[12px] font-medium truncate" style={{ color: "var(--text2)" }}>
                  {d.category}
                </span>
              </div>
              <span className="text-[12px] font-semibold" style={{ color: d.color }}>{d.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
