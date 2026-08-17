import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  Legend,
} from "recharts";

import { Route, Routes, BrowserRouter, Link } from "react-router-dom";

// Daily trend data for May 1 to May 31 matching reference chart
const dailyData = [
  { day: "01 May", thisMonth: 1.28, lastMonth: 0.85, lastYear: 0.35 },
  { day: "02 May", thisMonth: 0.93, lastMonth: 0.7, lastYear: 0.3 },
  { day: "03 May", thisMonth: 1.05, lastMonth: 0.78, lastYear: 0.32 },
  { day: "04 May", thisMonth: 0.97, lastMonth: 0.72, lastYear: 0.3 },
  { day: "05 May", thisMonth: 1.16, lastMonth: 0.73, lastYear: 0.31 },
  { day: "06 May", thisMonth: 1.32, lastMonth: 0.92, lastYear: 0.39 },
  { day: "07 May", thisMonth: 1.5, lastMonth: 0.96, lastYear: 0.45 },
  { day: "08 May", thisMonth: 1.34, lastMonth: 0.87, lastYear: 0.38 },
  { day: "09 May", thisMonth: 1.14, lastMonth: 0.8, lastYear: 0.38 },
  { day: "10 May", thisMonth: 1.24, lastMonth: 0.83, lastYear: 0.42 },
  { day: "11 May", thisMonth: 1.48, lastMonth: 0.91, lastYear: 0.39 },
  { day: "12 May", thisMonth: 1.15, lastMonth: 0.72, lastYear: 0.2 },
  { day: "13 May", thisMonth: 1.24, lastMonth: 0.8, lastYear: 0.35 },
  { day: "14 May", thisMonth: 1.46, lastMonth: 0.95, lastYear: 0.4 },
  { day: "15 May", thisMonth: 1.64, lastMonth: 1.16, lastYear: 0.5 },
  { day: "16 May", thisMonth: 1.66, lastMonth: 1.18, lastYear: 0.52 },
  { day: "17 May", thisMonth: 1.4, lastMonth: 0.92, lastYear: 0.4 },
  { day: "18 May", thisMonth: 1.59, lastMonth: 1.02, lastYear: 0.45 },
  { day: "19 May", thisMonth: 1.83, lastMonth: 1.3, lastYear: 0.6 },
  { day: "20 May", thisMonth: 1.7, lastMonth: 1.15, lastYear: 0.42 },
  { day: "21 May", thisMonth: 1.66, lastMonth: 1.16, lastYear: 0.46 },
  { day: "22 May", thisMonth: 1.5, lastMonth: 0.97, lastYear: 0.37 },
  { day: "23 May", thisMonth: 2.01, lastMonth: 1.04, lastYear: 0.42 },
  { day: "24 May", thisMonth: 1.6, lastMonth: 1.1, lastYear: 0.48 },
  { day: "25 May", thisMonth: 1.48, lastMonth: 0.97, lastYear: 0.46 },
  { day: "26 May", thisMonth: 1.66, lastMonth: 1.16, lastYear: 0.64 },
  { day: "27 May", thisMonth: 1.88, lastMonth: 1.22, lastYear: 0.66 },
  { day: "28 May", thisMonth: 1.69, lastMonth: 1.08, lastYear: 0.53 },
  { day: "29 May", thisMonth: 1.7, lastMonth: 0.91, lastYear: 0.38 },
  { day: "30 May", thisMonth: 2.08, lastMonth: 1.1, lastYear: 0.56 },
  { day: "31 May", thisMonth: 1.75, lastMonth: 1.3, lastYear: 0.59 },
];

// SVG Icons matching reference design
const WalletIcon = () => (
  <svg
    className="w-6 h-6 text-purple-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const LightningIcon = () => (
  <svg
    className="w-6 h-6 text-blue-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  </svg>
);

const GaugeIcon = () => (
  <svg
    className="w-6 h-6 text-orange-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const DocumentIcon = () => (
  <svg
    className="w-6 h-6 text-red-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

const TrendUpIcon = () => (
  <svg
    className="w-6 h-6 text-emerald-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
    />
  </svg>
);

const TargetIcon = () => (
  <svg
    className="w-6 h-6 text-blue-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth={2} />
    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth={2} />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </svg>
);

const ExpandIcon = () => (
  <svg
    className="w-4 h-4 text-slate-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
    />
  </svg>
);

// Custom Chart Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/90 text-white text-xs p-3 rounded-lg shadow-xl border border-slate-700 backdrop-blur-xs">
        <p className="font-semibold text-slate-200 mb-1 border-b border-slate-700 pb-1">
          {label}
        </p>
        {payload.map((entry, index) => {
          const seriesNames = {
            thisMonth: `This Month (01 May - 31 May 2025)`,
            lastMonth: "Last Month (01 Apr - 30 Apr 2025)",
            lastYear: "Same Month Last Year (01 May - 31 May 2024)",
          };
          return (
            <div
              key={index}
              className="flex items-center justify-between gap-4 py-0.5"
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-slate-300">
                  {seriesNames[entry.name] || entry.name}:
                </span>
              </div>
              <span className="font-mono font-medium text-white">
                PKR {entry.value.toFixed(2)} M
              </span>
            </div>
          );
        })}
      </div>
    );
  }
  return null;
};

// Section 3 Data Generator (31 days)
const section3Data = Array.from({ length: 31 }, (_, i) => {
  const dayNum = (i + 1).toString().padStart(2, "0");
  const dayLabel = `${dayNum} May`;

  // Category data (stacked total ~18M to 22M)
  const energyCost = 11 + Math.sin(i * 0.4) * 1.5 + (i % 3) * 0.4;
  const demandCost = 2.5 + Math.cos(i * 0.5) * 0.5;
  const otherCharges = 0.2 + (i % 4 === 0 ? 0.3 : 0.1);

  // Source data (stacked total ~15M to 20M)
  const grid = 7 + Math.sin(i * 0.5) * 1.2 + (i % 2) * 0.4;
  const solar = 4 + Math.cos(i * 0.4) * 0.6;
  const generator = 2 + Math.sin(i * 0.6) * 0.5;

  // Area data (stacked total ~16M to 22M)
  const production = 6 + Math.sin(i * 0.4) * 1.1;
  const utilities = 4 + Math.cos(i * 0.5) * 0.7;
  const hvac = 3 + Math.sin(i * 0.3) * 0.5;
  const others = 2 + Math.cos(i * 0.6) * 0.4;

  // Avg cost per kWh trend (between 16 and 23)
  const avgCostKwh = 18 + Math.sin(i * 0.6) * 2.8 + (i % 3) * 0.6;

  return {
    day: dayLabel,
    energyCost,
    demandCost,
    otherCharges,
    grid,
    solar,
    generator,
    production,
    utilities,
    hvac,
    others,
    avgCostKwh,
  };
});

// Custom Tooltip for Section 3 Small Charts
const SmallChartTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/90 text-white text-xs p-2 rounded shadow-md border border-slate-700">
        <p className="font-semibold text-slate-200 mb-1 border-b border-slate-700 pb-0.5">
          {label}
        </p>
        {payload.map((entry, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-3 py-0.5"
          >
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-slate-300">{entry.name}:</span>
            </div>
            <span className="font-mono font-medium text-white">
              {entry.value.toFixed(2)}{" "}
              {entry.name.includes("Avg") ? "/kWh" : "M"}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

function App() {
  const [timeframe, setTimeframe] = useState("Daily");

  const cardsData = [
    {
      title: "Total Cost (MTD)",
      amount: "PKR 24.68 M",
      change: "▼ 2.31%",
      changeColor: "text-emerald-600 font-semibold",
      bgIcon: "bg-purple-100",
      icon: <WalletIcon />,
    },
    {
      title: "Energy Cost (MTD)",
      amount: "PKR 22.14 M",
      change: "▼ 2.41%",
      changeColor: "text-emerald-600 font-semibold",
      bgIcon: "bg-blue-100",
      icon: <LightningIcon />,
    },
    {
      title: "Demand Cost (MTD)",
      amount: "PKR 2.54 M",
      change: "▼ 1.58%",
      changeColor: "text-emerald-600 font-semibold",
      bgIcon: "bg-orange-100",
      icon: <GaugeIcon />,
    },
    {
      title: "Other Charges (MTD)",
      amount: "PKR 0.00 M",
      change: "- 0.00%",
      changeColor: "text-slate-500 font-medium",
      bgIcon: "bg-red-100",
      icon: <DocumentIcon />,
    },
    {
      title: "Avg Cost per kWh",
      amount: "PKR 19.82 /kWh",
      change: "▼ 1.18%",
      changeColor: "text-emerald-600 font-semibold",
      bgIcon: "bg-emerald-100",
      icon: <TrendUpIcon />,
    },
    {
      title: "Budget (MTD)",
      amount: "PKR 25.00 M",
      change: "▲ 5.62%",
      changeColor: "text-red-600 font-semibold",
      bgIcon: "bg-sky-100",
      icon: <TargetIcon />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-6 text-slate-800 font-sans">
      {/* Top 6 KPI Cards Row */}
      <section className="mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {cardsData.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`p-2.5 rounded-lg flex items-center justify-center ${card.bgIcon}`}
                >
                  {card.icon}
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">
                    {card.title}
                  </div>
                  <div className="text-base font-bold text-slate-900 mt-0.5">
                    {card.amount}
                  </div>
                </div>
              </div>
              <div className="text-xs flex items-center gap-1.5 pt-2 border-t border-slate-100">
                <span className="text-slate-500">vs Last Month</span>
                <span className={`ml-auto ${card.changeColor}`}>
                  {card.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Section: Chart (Left) & Summary Card (Right) */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Chart Container (Top Left below cards) */}
          <div className="lg:col-span-8 xl:col-span-9 bg-white rounded-xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between">
            {/* Header Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <h2 className="text-base font-bold text-slate-800">
                Total Cost Trend (Daily)
              </h2>
              <div className="flex items-center gap-2">
                <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
                  {["Daily", "Weekly", "Monthly"].map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setTimeframe(tf)}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                        timeframe === tf
                          ? "bg-white text-blue-600 shadow-xs border border-slate-200/60"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
                <button
                  className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
                  title="Expand"
                >
                  <ExpandIcon />
                </button>
              </div>
            </div>

            {/* Sub-header Legend */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-xs">
              <span className="font-semibold text-slate-600">PKR (M)</span>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0078d4] inline-block"></span>
                  <span className="text-slate-600">
                    This Month (01 May - 31 May 2025)
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a] inline-block"></span>
                  <span className="text-slate-600">
                    Last Month (01 Apr - 30 Apr 2025)
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#9333ea] inline-block"></span>
                  <span className="text-slate-600">
                    Same Month Last Year (01 May - 31 May 2024)
                  </span>
                </div>
              </div>
            </div>

            {/* Line Chart */}
            <div className="w-full h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={dailyData}
                  margin={{ top: 10, right: 15, left: -15, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickLine={false}
                    axisLine={{ stroke: "#cbd5e1" }}
                    interval={4}
                  />
                  <YAxis
                    domain={[0, 2.5]}
                    ticks={[0, 0.5, 1.0, 1.5, 2.0, 2.5]}
                    tickFormatter={(v) => `${v.toFixed(1)}M`}
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<CustomTooltip payload={dailyData} />} />
                  <Line
                    type="monotone"
                    dataKey="thisMonth"
                    stroke="#0078d4"
                    strokeWidth={2}
                    dot={{
                      r: 3.5,
                      fill: "#0078d4",
                      stroke: "#ffffff",
                      strokeWidth: 1.5,
                    }}
                    activeDot={{ r: 5.5, strokeWidth: 2 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="lastMonth"
                    stroke="#16a34a"
                    strokeWidth={2}
                    dot={{
                      r: 3.5,
                      fill: "#16a34a",
                      stroke: "#ffffff",
                      strokeWidth: 1.5,
                    }}
                    activeDot={{ r: 5.5, strokeWidth: 2 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="lastYear"
                    stroke="#9333ea"
                    strokeWidth={2}
                    dot={{
                      r: 3.5,
                      fill: "#9333ea",
                      stroke: "#ffffff",
                      strokeWidth: 1.5,
                    }}
                    activeDot={{ r: 5.5, strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Summary (MTD) Sidebar Card */}
          <div className="lg:col-span-4 xl:col-span-3 bg-white rounded-xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-800 mb-4 border-b border-slate-100 pb-3">
                Summary (MTD)
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-500 font-medium">Total Cost</span>
                  <span className="font-bold text-slate-900">PKR 24.68 M</span>
                </div>

                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-500 font-medium">
                    Highest Day
                  </span>
                  <div className="text-right">
                    <div className="font-bold text-slate-900">PKR 1.42 M</div>
                    <div className="text-[11px] text-slate-400 font-normal">
                      28 May 2025
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-500 font-medium">Lowest Day</span>
                  <div className="text-right">
                    <div className="font-bold text-slate-900">PKR 0.61 M</div>
                    <div className="text-[11px] text-slate-400 font-normal">
                      04 May 2025
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-500 font-medium">
                    Daily Average
                  </span>
                  <span className="font-bold text-slate-900">PKR 0.80 M</span>
                </div>
              </div>
            </div>

            {/* Highlighted Footer Badge */}
            <div className="mt-6 pt-4 border-t border-slate-100">
              <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl p-3 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-700">
                  vs Last Month
                </span>
                <span className="inline-flex items-center gap-1 bg-emerald-100/90 text-emerald-700 font-semibold px-2.5 py-1 rounded-full text-xs">
                  ▼ 2.31% (PKR 0.58 M)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Third Section: 4 Charts Grid (Category, Source, Area, Avg Cost per kWh) */}
      <section className="mt-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* 1. Cost Trend by Category (MTD) */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-800">
                  Cost Trend by Category (MTD)
                </h3>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span className="font-medium text-slate-500">PKR (M)</span>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-xs bg-[#0066FF] inline-block"></span>
                    Energy Cost
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-xs bg-[#FF8800] inline-block"></span>
                    Demand Cost
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-xs bg-[#10b981] inline-block"></span>
                    Other Charges
                  </span>
                </div>
              </div>
              <div className="w-full h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={section3Data}
                    margin={{ top: 5, right: 5, left: -25, bottom: 0 }}
                  >
                    <XAxis
                      dataKey="day"
                      ticks={[
                        "01 May",
                        "06 May",
                        "11 May",
                        "16 May",
                        "21 May",
                        "26 May",
                        "31 May",
                      ]}
                      tick={{ fontSize: 9, fill: "#64748b" }}
                      tickLine={false}
                      axisLine={{ stroke: "#cbd5e1" }}
                    />
                    <YAxis
                      domain={[0, 25]}
                      ticks={[0, 5, 10, 15, 20, 25]}
                      tick={{ fontSize: 9, fill: "#64748b" }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip content={<SmallChartTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="energyCost"
                      name="Energy Cost"
                      stackId="1"
                      stroke="#0066FF"
                      fill="#0066FF"
                      fillOpacity={1}
                    />
                    <Area
                      type="monotone"
                      dataKey="demandCost"
                      name="Demand Cost"
                      stackId="1"
                      stroke="#FF8800"
                      fill="#FF8800"
                      fillOpacity={1}
                    />
                    <Area
                      type="monotone"
                      dataKey="otherCharges"
                      name="Other Charges"
                      stackId="1"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={1}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* 2. Cost Trend by Source (MTD) */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-800">
                  Cost Trend by Source (MTD)
                </h3>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span className="font-medium text-slate-500">PKR (M)</span>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-xs bg-[#0066FF] inline-block"></span>
                    Grid
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-xs bg-[#10b981] inline-block"></span>
                    Solar
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-xs bg-[#FF8800] inline-block"></span>
                    Generator
                  </span>
                </div>
              </div>
              <div className="w-full h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={section3Data}
                    margin={{ top: 5, right: 5, left: -25, bottom: 0 }}
                  >
                    <XAxis
                      dataKey="day"
                      ticks={[
                        "01 May",
                        "06 May",
                        "11 May",
                        "16 May",
                        "21 May",
                        "26 May",
                        "31 May",
                      ]}
                      tick={{ fontSize: 9, fill: "#64748b" }}
                      tickLine={false}
                      axisLine={{ stroke: "#cbd5e1" }}
                    />
                    <YAxis
                      domain={[0, 25]}
                      ticks={[0, 5, 10, 15, 20, 25]}
                      tick={{ fontSize: 9, fill: "#64748b" }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip content={<SmallChartTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="grid"
                      name="Grid"
                      stackId="1"
                      stroke="#0066FF"
                      fill="#0066FF"
                      fillOpacity={1}
                    />
                    <Area
                      type="monotone"
                      dataKey="solar"
                      name="Solar"
                      stackId="1"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={1}
                    />
                    <Area
                      type="monotone"
                      dataKey="generator"
                      name="Generator"
                      stackId="1"
                      stroke="#FF8800"
                      fill="#FF8800"
                      fillOpacity={1}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* 3. Cost Trend by Area (MTD) */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-800">
                  Cost Trend by Area (MTD)
                </h3>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span className="font-medium text-slate-500">PKR (M)</span>
                <div className="flex items-center gap-1.5 text-[10px]">
                  <span className="flex items-center gap-0.5">
                    <span className="w-2 h-2 rounded-xs bg-[#0066FF] inline-block"></span>
                    Production
                  </span>
                  <span className="flex items-center gap-0.5">
                    <span className="w-2 h-2 rounded-xs bg-[#10b981] inline-block"></span>
                    Utilities
                  </span>
                  <span className="flex items-center gap-0.5">
                    <span className="w-2 h-2 rounded-xs bg-[#8b5cf6] inline-block"></span>
                    HVAC
                  </span>
                  <span className="flex items-center gap-0.5">
                    <span className="w-2 h-2 rounded-xs bg-[#ec4899] inline-block"></span>
                    Others
                  </span>
                </div>
              </div>
              <div className="w-full h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={section3Data}
                    margin={{ top: 5, right: 5, left: -25, bottom: 0 }}
                  >
                    <XAxis
                      dataKey="day"
                      ticks={[
                        "01 May",
                        "06 May",
                        "11 May",
                        "16 May",
                        "21 May",
                        "26 May",
                        "31 May",
                      ]}
                      tick={{ fontSize: 9, fill: "#64748b" }}
                      tickLine={false}
                      axisLine={{ stroke: "#cbd5e1" }}
                    />
                    <YAxis
                      domain={[0, 25]}
                      ticks={[0, 5, 10, 15, 20, 25]}
                      tick={{ fontSize: 9, fill: "#64748b" }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip content={<SmallChartTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="production"
                      name="Production"
                      stackId="1"
                      stroke="#0066FF"
                      fill="#0066FF"
                      fillOpacity={1}
                    />
                    <Area
                      type="monotone"
                      dataKey="utilities"
                      name="Utilities"
                      stackId="1"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={1}
                    />
                    <Area
                      type="monotone"
                      dataKey="hvac"
                      name="HVAC"
                      stackId="1"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={1}
                    />
                    <Area
                      type="monotone"
                      dataKey="others"
                      name="Others"
                      stackId="1"
                      stroke="#ec4899"
                      fill="#ec4899"
                      fillOpacity={1}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* 4. Avg Cost per kWh Trend */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-800">
                  Avg Cost per kWh Trend
                </h3>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                <span className="font-medium text-slate-500">PKR / kWh</span>
              </div>
              <div className="w-full h-[155px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={section3Data}
                    margin={{ top: 5, right: 5, left: -25, bottom: 0 }}
                  >
                    <XAxis
                      dataKey="day"
                      ticks={[
                        "01 May",
                        "06 May",
                        "11 May",
                        "16 May",
                        "21 May",
                        "26 May",
                        "31 May",
                      ]}
                      tick={{ fontSize: 9, fill: "#64748b" }}
                      tickLine={false}
                      axisLine={{ stroke: "#cbd5e1" }}
                    />
                    <YAxis
                      domain={[10, 24]}
                      ticks={[10, 12, 14, 16, 18, 20, 22, 24]}
                      tick={{ fontSize: 9, fill: "#64748b" }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip content={<SmallChartTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="avgCostKwh"
                      name="Avg Cost"
                      stroke="#0078d4"
                      strokeWidth={1.5}
                      dot={{ r: 2.5, fill: "#0078d4", stroke: "#0078d4" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-500">
                This Month Avg{" "}
                <strong className="text-slate-900 ml-1">19.82</strong>
              </span>
              <span className="text-slate-500 flex items-center gap-1">
                vs Last Month Avg{" "}
                <span className="text-emerald-600 font-semibold">
                  ▼ 1.18% (0.24)
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>
      {/* Fourth Section: Daily Cost Summary & Cost Insights */}
      <section className="mt-6 mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Daily Cost Summary */}
          <div className="lg:col-span-7 xl:col-span-7 bg-white rounded-xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between">
            <h2 className="text-base font-bold text-slate-800 mb-4">
              Daily Cost Summary (PKR)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-3 font-medium whitespace-nowrap">Date</th>
                    <th className="py-3 font-medium text-right whitespace-nowrap">
                      Energy Cost
                    </th>
                    <th className="py-3 font-medium text-right whitespace-nowrap">
                      Demand Cost
                    </th>
                    <th className="py-3 font-medium text-right whitespace-nowrap">
                      Other Charges
                    </th>
                    <th className="py-3 font-medium text-right whitespace-nowrap">
                      Total Cost
                    </th>
                    <th className="py-3 font-medium text-right whitespace-nowrap">
                      vs Last Month
                    </th>
                    <th className="py-3 font-medium text-right whitespace-nowrap">
                      vs Last Year
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100 text-slate-700 hover:bg-slate-50">
                    <td className="py-3 whitespace-nowrap">01 May</td>
                    <td className="py-3 text-right">687,250</td>
                    <td className="py-3 text-right">74,320</td>
                    <td className="py-3 text-right">0</td>
                    <td className="py-3 text-right">761,570</td>
                    <td className="py-3 text-right text-emerald-600 font-medium">
                      ▼ -2.15%
                    </td>
                    <td className="py-3 text-right text-red-500 font-medium">
                      ▲ +8.62%
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 text-slate-700 hover:bg-slate-50">
                    <td className="py-3 whitespace-nowrap">02 May</td>
                    <td className="py-3 text-right">698,140</td>
                    <td className="py-3 text-right">76,880</td>
                    <td className="py-3 text-right">0</td>
                    <td className="py-3 text-right">775,020</td>
                    <td className="py-3 text-right text-emerald-600 font-medium">
                      ▼ -1.48%
                    </td>
                    <td className="py-3 text-right text-red-500 font-medium">
                      ▼ -7.91%
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 text-slate-700 hover:bg-slate-50">
                    <td className="py-3 whitespace-nowrap">03 May</td>
                    <td className="py-3 text-right">642,310</td>
                    <td className="py-3 text-right">71,250</td>
                    <td className="py-3 text-right">0</td>
                    <td className="py-3 text-right">713,560</td>
                    <td className="py-3 text-right text-emerald-600 font-medium">
                      ▼ -3.22%
                    </td>
                    <td className="py-3 text-right text-red-500 font-medium">
                      ▲ +6.33%
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 text-slate-400">
                    <td className="py-3 text-center" colSpan={7}>
                      ...
                    </td>
                  </tr>
                  <tr className="border-b border-slate-100 text-slate-700 hover:bg-slate-50">
                    <td className="py-3 whitespace-nowrap">31 May</td>
                    <td className="py-3 text-right">912,870</td>
                    <td className="py-3 text-right">94,560</td>
                    <td className="py-3 text-right">0</td>
                    <td className="py-3 text-right">1,007,430</td>
                    <td className="py-3 text-right text-emerald-600 font-medium">
                      ▼ -1.26%
                    </td>
                    <td className="py-3 text-right text-red-500 font-medium">
                      ▲ +9.18%
                    </td>
                  </tr>
                  <tr className="font-bold text-emerald-600 pt-2">
                    <td className="py-4 whitespace-nowrap">Total (MTD)</td>
                    <td className="py-4 text-right">22,137,850</td>
                    <td className="py-4 text-right">2,543,680</td>
                    <td className="py-4 text-right">0</td>
                    <td className="py-4 text-right">24,681,530</td>
                    <td className="py-4 text-right">▼ -2.31%</td>
                    <td className="py-4 text-right text-red-500">▲ 7.45%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Cost Insights */}
          <div className="lg:col-span-5 xl:col-span-5 bg-white rounded-xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between">
            <h2 className="text-base font-bold text-slate-800 mb-4">
              Cost Insights
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 h-full">
              {/* Insights List */}
              <div className="flex-1 space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                    <TrendUpIcon className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-800">
                      <span className="font-semibold">
                        Total cost decreased by 2.31%
                      </span>{" "}
                      compared to last month.
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Good cost control and efficient energy usage.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                    <LightningIcon className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-800">
                      <span className="font-semibold">
                        Energy cost decreased by 2.41%
                      </span>{" "}
                      compared to last month.
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Lower consumption and improved tariff management.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0 mt-0.5">
                    <GaugeIcon className="w-4 h-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-800">
                      <span className="font-semibold">
                        Demand cost decreased by 1.58%
                      </span>{" "}
                      compared to last month.
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Peak demand well managed within limits.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center shrink-0 mt-0.5">
                    <DocumentIcon className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-800">
                      <span className="font-semibold">
                        Average cost per kWh improved by 1.18%.
                      </span>
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Better efficiency and optimized operations.
                    </p>
                  </div>
                </div>
              </div>

              {/* Total Savings Card */}
              <div className="sm:w-48 flex flex-col gap-4 sm:border-l border-slate-100 sm:pl-6 shrink-0">
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100/50">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-xs font-semibold text-emerald-800">
                      Total Savings (MTD)
                    </span>
                  </div>
                  <div className="text-lg font-bold text-slate-900 mb-1">
                    PKR 0.58 M
                  </div>
                  <div className="text-[11px] font-medium text-emerald-600">
                    2.31% vs Last Month
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs py-2 border-b border-slate-100">
                  <span className="text-slate-500">vs Last Month</span>
                  <div className="text-right">
                    <span className="text-emerald-600 font-semibold block">
                      ▼ 2.31%
                    </span>
                    <span className="text-slate-400 text-[10px]">
                      PKR -0.58 M
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs py-2">
                  <span className="text-slate-500">vs Last Year</span>
                  <div className="text-right">
                    <span className="text-red-500 font-semibold block">
                      ▲ 7.45%
                    </span>
                    <span className="text-slate-400 text-[10px]">
                      PKR 1.72 M
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
