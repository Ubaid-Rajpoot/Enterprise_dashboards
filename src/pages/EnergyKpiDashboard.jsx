import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  LabelList,
  Line,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = {
  blue: "#2478e4",
  green: "#1a9e4b",
  orange: "#f28c1e",
  purple: "#9c27b0",
  gray: "#8a94a6",
  navy: "#22314e",
  grid: "#eef1f6",
};

const DAILY_VALUES = [
  70, 66, 64, 67, 73, 62, 61, 60, 52, 68, 70, 74, 71, 81, 88, 70, 66, 64,
  82, 70, 66, 61, 58, 74, 68, 76, 88, 86, 87, 74, 81,
];

const SOURCE_DATA = [
  { name: "Grid", value: 774455, pct: 62.15, color: COLORS.blue },
  { name: "Solar", value: 316598, pct: 25.42, color: COLORS.green },
  { name: "Generator", value: 154627, pct: 12.43, color: COLORS.orange },
];

const AREA_DATA = [
  { name: "Production", value: 612450, pct: "49.15%", color: COLORS.blue },
  { name: "Utilities", value: 256340, pct: "20.58%", color: COLORS.green },
  { name: "HVAC", value: 189560, pct: "15.22%", color: COLORS.orange },
  { name: "Lighting", value: 112780, pct: "9.06%", color: COLORS.purple },
  { name: "Others", value: 74550, pct: "5.99%", color: COLORS.gray },
];

const AREA_ACHIEVEMENT = [
  { area: "Production", actual: "612,450", target: "650,000", achievement: 94.22 },
  { area: "Utilities", actual: "256,340", target: "280,000", achievement: 91.56 },
  { area: "HVAC", actual: "189,560", target: "200,000", achievement: 94.78 },
  { area: "Lighting", actual: "112,780", target: "120,000", achievement: 93.98 },
  { area: "Others", actual: "74,550", target: "100,000", achievement: 74.55 },
];

const X_TICKS = [
  { day: 1, label: "01 May" },
  { day: 5, label: "05 May" },
  { day: 10, label: "10 May" },
  { day: 15, label: "15 May" },
  { day: 20, label: "20 May" },
  { day: 25, label: "25 May" },
  { day: 31, label: "31 May" },
];

const CARD =
  "min-w-0 min-h-0 flex flex-col rounded-lg border border-[#e6e9ef] bg-white px-[14px] py-3 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_1px_3px_rgba(16,24,40,0.06)]";

function Icon({ children, className = "h-[22px] w-[22px]", fill = "none", stroke = "currentColor", strokeWidth = 1.8 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function BoltIcon({ className = "h-[22px] w-[22px]" }) {
  return (
    <Icon className={className} fill="currentColor" stroke="none">
      <path d="M13 2 4.5 13.5h6L10 22l8.5-11.5h-6z" />
    </Icon>
  );
}

function TargetIcon({ className = "h-[22px] w-[22px]" }) {
  return (
    <Icon className={className} stroke="#1a9e4b">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.8" fill="#1a9e4b" />
      <path d="m20 4-6.6 6.6M20 4h-3.5M20 4v3.5" />
    </Icon>
  );
}

function CostIcon({ className = "h-[22px] w-[22px]" }) {
  return (
    <Icon className={className} fill="currentColor" stroke="none">
      <path d="M9.5 5.5 8 2.5h8l-1.5 3z" />
      <path d="M9.5 5.5h5c2.6 2.8 4.5 6 4.5 9 0 4-3.2 6-7 6s-7-2-7-6c0-3 1.9-6.2 4.5-9z" />
      <text x="12" y="16.5" fontSize="8" fill="#fff" textAnchor="middle" fontWeight="700">
        $
      </text>
    </Icon>
  );
}

function GaugeIcon({ className = "h-[22px] w-[22px]", color = "#f28c1e" }) {
  return (
    <Icon className={className} stroke={color}>
      <path d="M4.5 15a7.5 7.5 0 0 1 15 0" />
      <path d="m12 15 3.5-3.5" />
      <path d="M5.5 19h13" />
    </Icon>
  );
}

function CloudIcon({ className = "h-[22px] w-[22px]" }) {
  return (
    <Icon className={className} fill="currentColor" stroke="none">
      <path d="M7 18.5a4.2 4.2 0 0 1-.6-8.36 5.6 5.6 0 0 1 10.9-1.03A4.6 4.6 0 0 1 17 18.5z" />
      <text x="12" y="15.5" fontSize="6" fill="#fff" textAnchor="middle" fontWeight="700">
        CO₂
      </text>
    </Icon>
  );
}

function CalendarIcon({ className = "h-[13px] w-[13px]" }) {
  return (
    <Icon className={className} stroke="#5b6472">
      <rect x="4" y="5" width="16" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M4 10h16" />
    </Icon>
  );
}

function InfoIcon() {
  return (
    <Icon className="h-3 w-3 shrink-0" stroke="#9aa4b2" strokeWidth={2}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8v.2" />
    </Icon>
  );
}

function DownloadIcon() {
  return (
    <Icon className="h-3.5 w-3.5" stroke="currentColor" strokeWidth={2}>
      <path d="M12 4v10M7 10l5 5 5-5M5 19h14" />
    </Icon>
  );
}

function PeakDemandIcon() {
  return (
    <Icon className="h-5 w-5" stroke={COLORS.blue}>
      <path d="M4 20h16M6 20v-8h3v8M11 20V9h3v11M16 20V5h3v15M6 8l5-3 4 2 4-3" />
    </Icon>
  );
}

function PowerFactorIcon() {
  return (
    <Icon className="h-5 w-5" stroke={COLORS.blue}>
      <path d="M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5M18 3v4h-4M6 21v-4h4" />
    </Icon>
  );
}

function EnergyIntensityIcon() {
  return (
    <Icon className="h-5 w-5" stroke={COLORS.green}>
      <path d="M5 14a7 7 0 0 1 14 0" strokeDasharray="2.5 2.5" />
      <path d="m12 14 3-3M12 18c1.5 0 3-1 3.5-3-2.5 0-4 .8-4.8 2.4" />
    </Icon>
  );
}

function LeafIcon() {
  return (
    <Icon className="h-5 w-5" stroke={COLORS.green}>
      <path d="M6 18C6 10 12 6 19 5c-.5 7-4 13-13 13zM6 18c2-5 6-9 10-10" />
    </Icon>
  );
}

function Delta({ children, tone = "good" }) {
  return <b className={tone === "bad" ? "text-[#e5484d]" : "text-[#16a34a]"}>{children}</b>;
}

function MetricHeader({ icon, title, centered = false }) {
  return (
    <div className={`flex min-w-0 items-center gap-2 ${centered ? "justify-center" : ""}`}>
      <span className="inline-flex shrink-0">{icon}</span>
      <span className="truncate text-[11px] font-medium text-[#4a5568]">{title}</span>
    </div>
  );
}

function AchievementRing() {
  const data = [
    { name: "Achieved", value: 92.27, color: COLORS.green },
    { name: "Remaining", value: 7.73, color: "#e8ecf1" },
  ];

  return (
    <div className="relative h-[92px] w-[92px] shrink-0">
      <PieChart width={92} height={92}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          innerRadius={36}
          outerRadius={43}
          startAngle={90}
          endAngle={-270}
          paddingAngle={0}
          stroke="none"
          cornerRadius={4}
        >
          {data.map((item) => (
            <Cell key={item.name} fill={item.color} />
          ))}
        </Pie>
      </PieChart>
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[14px] font-extrabold text-[#22314e]">
        92.27%
      </span>
    </div>
  );
}

function SelectControl({ value, options, onChange }) {
  return (
    <div className="relative shrink-0">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full appearance-none rounded-md border border-[#dfe4ee] bg-white py-[5px] pl-[10px] pr-7 text-[11px] font-medium text-[#22314e] outline-none focus:outline-none focus:border-[#dfe4ee] focus:ring-0 focus-visible:border-[#2478e4] focus-visible:ring-1 focus-visible:ring-[#2478e4]/20"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-2 top-1/2 h-1.5 w-2 -translate-y-1/2 text-[#667788]"
        viewBox="0 0 8 6"
        fill="none"
        aria-hidden="true"
      >
        <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function PanelHeader({ title, right, unit }) {
  return (
    <div className="mb-1.5 flex shrink-0 items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-1.5 truncate text-[13px] font-bold text-[#22314e]">
        <span className="truncate">{title}</span>
        <InfoIcon />
      </div>
      {right || (unit && <span className="shrink-0 text-[10px] font-medium text-[#8a94a6]">{unit}</span>)}
    </div>
  );
}

function Legend({ dashed = false, items = [
  { label: "Actual Consumption (kWh)", color: COLORS.blue },
  { label: "Target (kWh)", color: COLORS.green },
] }) {
  return (
    <div className="mb-1 flex flex-wrap items-center gap-x-[18px] gap-y-1 pl-10">
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-1.5 whitespace-nowrap text-[10px] text-[#5b6b85]">
          <span
            className={`inline-block w-4 border-t-[2.5px] ${dashed && index === 1 ? "border-dashed" : ""}`}
            style={{ borderColor: item.color }}
          />
          {item.label}
        </span>
      ))}
    </div>
  );
}

function ChartTooltip({ active, payload, label, valueFormatter = (value) => value }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-md border border-white/10 bg-[#22314e]/95 px-2.5 py-2 text-[10px] text-white shadow-xl">
      <div className="mb-1 border-b border-white/10 pb-1 font-semibold text-slate-200">{label}</div>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2 py-0.5">
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: entry.color || entry.fill }} />
          <span className="text-slate-300">{entry.name || entry.dataKey}</span>
          <strong className="ml-auto pl-2 font-semibold text-white">
            {valueFormatter(entry.value, entry.payload)}
          </strong>
        </div>
      ))}
    </div>
  );
}

function formatCompact(value) {
  if (value === 0) return "0";
  if (value >= 1000000) return `${(value / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  return `${Math.round(value / 1000)}K`;
}

function formatFull(value) {
  return Number(value).toLocaleString("en-US");
}

function ConsumptionChart({ mode }) {
  const data = useMemo(() => {
    if (mode === "Daily") {
      return DAILY_VALUES.map((value, index) => ({ day: index + 1, actual: value * 1000 }));
    }

    if (mode === "Weekly") {
      return Array.from({ length: 5 }, (_, week) => ({
        label: `Week ${week + 1}`,
        actual: DAILY_VALUES.slice(week * 7, week * 7 + 7).reduce((sum, value) => sum + value, 0) * 1000,
      }));
    }

    return [{ label: "May", actual: 1245680 }];
  }, [mode]);

  const daily = mode === "Daily";
  const max = daily ? 100000 : mode === "Weekly" ? 600000 : 1500000;
  const ticks = daily ? [0, 20000, 40000, 60000, 80000, 100000] : mode === "Weekly" ? [0, 150000, 300000, 450000, 600000] : [0, 300000, 600000, 900000, 1200000, 1500000];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data} margin={{ top: 10, right: 8, left: 4, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={COLORS.grid} />
        <XAxis
          dataKey={daily ? "day" : "label"}
          type={daily ? "number" : "category"}
          domain={daily ? [1, 31] : undefined}
          ticks={daily ? X_TICKS.map((tick) => tick.day) : undefined}
          tickFormatter={(value) => (daily ? X_TICKS.find((tick) => tick.day === value)?.label ?? "" : value)}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 9, fill: COLORS.gray }}
          interval={0}
        />
        <YAxis
          domain={[0, max]}
          ticks={ticks}
          tickFormatter={formatCompact}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 9, fill: COLORS.gray }}
          width={38}
        />
        <Tooltip
          content={
            <ChartTooltip
              valueFormatter={(value) => `${formatFull(value)} kWh`}
            />
          }
          cursor={{ fill: "rgba(34,49,78,0.04)" }}
        />
        <Bar dataKey="actual" name="Actual Consumption" fill={COLORS.blue} radius={[2, 2, 0, 0]} maxBarSize={26} />
        {daily && (
          <ReferenceLine
            y={80000}
            stroke={COLORS.green}
            strokeWidth={1.8}
            strokeDasharray="6 4"
          />
        )}
      </ComposedChart>
    </ResponsiveContainer>
  );
}

function CumulativeChart({ mode }) {
  const data = useMemo(() => {
    const total = DAILY_VALUES.reduce((sum, value) => sum + value, 0);
    const scale = 1245680 / (total * 1000);
    const target = mode === "MTD" ? 1350000 : 1310000;

    return DAILY_VALUES.map((value, index) => {
      const actual = DAILY_VALUES.slice(0, index + 1).reduce((sum, dailyValue) => sum + dailyValue * 1000 * scale, 0);
      return {
        day: index + 1,
        actual: Math.round(actual),
        target: Math.round((target * index) / 30),
      };
    });
  }, [mode]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 8, left: 5, bottom: 0 }}>
        <defs>
          <linearGradient id="cumulative-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.blue} stopOpacity={0.2} />
            <stop offset="100%" stopColor={COLORS.blue} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke={COLORS.grid} />
        <XAxis
          dataKey="day"
          type="number"
          domain={[1, 31]}
          ticks={X_TICKS.map((tick) => tick.day)}
          tickFormatter={(value) => X_TICKS.find((tick) => tick.day === value)?.label ?? ""}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 9, fill: COLORS.gray }}
          interval={0}
        />
        <YAxis
          domain={[0, 1500000]}
          ticks={[0, 300000, 600000, 900000, 1200000, 1500000]}
          tickFormatter={formatCompact}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 9, fill: COLORS.gray }}
          width={40}
        />
        <Tooltip
          content={
            <ChartTooltip
              valueFormatter={(value) => `${formatFull(value)} kWh`}
            />
          }
          cursor={{ stroke: "#cbd5e1", strokeDasharray: "3 3" }}
        />
        <Area
          type="monotone"
          dataKey="actual"
          name="Actual Cumulative"
          stroke={COLORS.blue}
          strokeWidth={1.8}
          fill="url(#cumulative-fill)"
          dot={{ r: 2.2, fill: COLORS.blue, stroke: COLORS.blue }}
          activeDot={{ r: 4 }}
        />
        <Line
          type="linear"
          dataKey="target"
          name="Target Cumulative"
          stroke={COLORS.green}
          strokeWidth={1.8}
          strokeDasharray="6 4"
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function SourceDonut({ data = SOURCE_DATA, total = "1,245,680", unit = "kWh" }) {
  return (
    <div className="relative h-[170px] w-[170px] shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={54}
            outerRadius={84}
            paddingAngle={3}
            stroke="none"
          >
            {data.map((item) => (
              <Cell key={item.name} fill={item.color} />
            ))}
          </Pie>
          <Tooltip
            content={
              <ChartTooltip
                valueFormatter={(value, payload) => `${payload?.pct ?? value}% · ${formatFull(payload?.value ?? value)} kWh`}
              />
            }
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-[14px] font-extrabold leading-tight text-[#22314e]">{total}</span>
        <span className="text-[9px] font-semibold leading-tight text-[#8a94a6]">{unit}</span>
      </div>
    </div>
  );
}

function SourceLegend() {
  return (
    <div className="flex min-w-0 flex-1 flex-col justify-center gap-[14px]">
      {SOURCE_DATA.map((source) => (
        <div key={source.name} className="flex items-start gap-2">
          <span className="mt-0.5 h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: source.color }} />
          <span className="min-w-0 flex-1 whitespace-nowrap text-[11px] font-medium text-[#3c4763]">{source.name}</span>
          <span className="text-right">
            <span className="block text-[11px] font-bold text-[#22314e]">{source.pct.toFixed(2)}%</span>
            <span className="mt-px block whitespace-nowrap text-[9.5px] text-[#8a94a6]">{formatFull(source.value)} kWh</span>
          </span>
        </div>
      ))}
    </div>
  );
}

function AreaChartByArea() {
  const data = AREA_DATA.map((area) => ({
    ...area,
    display: `${formatFull(area.value)}  ${area.pct}`,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 4, left: 0, bottom: 18 }}
      >
        <CartesianGrid horizontal={false} stroke={COLORS.grid} />
        <XAxis
          type="number"
          domain={[0, 800000]}
          ticks={[0, 200000, 400000, 600000, 800000]}
          tickFormatter={formatCompact}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 9, fill: COLORS.gray }}
        />
        <YAxis
          type="category"
          dataKey="name"
          width={72}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 10, fill: "#4a5568" }}
        />
        <Tooltip
          content={<ChartTooltip valueFormatter={(value, payload) => `${formatFull(value)} kWh · ${payload?.pct}`} />}
          cursor={{ fill: "rgba(34,49,78,0.04)" }}
        />
        <Bar dataKey="value" name="Energy" radius={[0, 3, 3, 0]} maxBarSize={24}>
          {data.map((area) => (
            <Cell key={area.name} fill={area.color} />
          ))}
          <LabelList dataKey="display" position="right" fill={COLORS.navy} style={{ fontSize: 9.5, fontWeight: 600 }} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

function ProgressBar({ value, color }) {
  return (
    <span className="h-[5px] w-[92px] shrink-0 overflow-hidden rounded-full bg-[#edf0f4]">
      <span className="block h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
    </span>
  );
}

function AchievementTable() {
  return (
    <div className="min-h-0 flex-1 overflow-hidden">
      <table className="w-full border-collapse text-[10px] leading-tight text-[#22314e]">
        <thead>
          <tr>
            <th className="bg-[#f5f7fa] px-2 py-[5px] text-left text-[9.5px] font-semibold text-[#61708b]">Area</th>
            <th className="bg-[#f5f7fa] px-2 py-[5px] text-right text-[9.5px] font-semibold text-[#61708b]">Actual (kWh)</th>
            <th className="bg-[#f5f7fa] px-2 py-[5px] text-right text-[9.5px] font-semibold text-[#61708b]">Target (kWh)</th>
            <th className="bg-[#f5f7fa] px-2 py-[5px] text-left text-[9.5px] font-semibold text-[#61708b]">Achievement</th>
          </tr>
        </thead>
        <tbody>
          {AREA_ACHIEVEMENT.map((row) => (
            <tr key={row.area}>
              <td className="whitespace-nowrap border-b border-[#eef1f6] px-2 py-[5px] font-medium">{row.area}</td>
              <td className="whitespace-nowrap border-b border-[#eef1f6] px-2 py-[5px] text-right font-medium">{row.actual}</td>
              <td className="whitespace-nowrap border-b border-[#eef1f6] px-2 py-[5px] text-right font-medium">{row.target}</td>
              <td className="border-b border-[#eef1f6] px-2 py-[5px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-12 font-semibold">{row.achievement.toFixed(2)}%</span>
                  <ProgressBar value={row.achievement} color={row.achievement < 80 ? COLORS.orange : COLORS.green} />
                </div>
              </td>
            </tr>
          ))}
          <tr>
            <td className="border-t border-[#e2e7ef] px-2 py-[5px] font-bold">Total</td>
            <td className="border-t border-[#e2e7ef] px-2 py-[5px] text-right font-bold">1,245,680</td>
            <td className="border-t border-[#e2e7ef] px-2 py-[5px] text-right font-bold">1,350,000</td>
            <td className="border-t border-[#e2e7ef] px-2 py-[5px] font-bold">92.27%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function MetricCard({ icon, title, value, unit, target, delta, tone = "good" }) {
  return (
    <div className="min-w-0 rounded-lg border border-[#e6e9ef] bg-white px-3 py-2.5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <MetricHeader icon={icon} title={title} />
      <div className="mt-1.5 whitespace-nowrap text-[16px] font-bold text-[#22314e]">
        {value} {unit && <small className="text-[10px] font-semibold text-[#4a5568]">{unit}</small>}
      </div>
      <div className="mt-auto flex items-center justify-between gap-1 pt-2 text-[10px] text-[#8a94a6]">
        <span className="truncate">{target}</span>
        <Delta tone={tone}>{delta}</Delta>
      </div>
    </div>
  );
}

function useStageLayout() {
  const readLayout = () => {
    if (typeof window === "undefined") return { compact: false, verticalScale: 1 };
    const compact = window.innerWidth < 1100;
    return {
      compact,
      verticalScale: compact ? 1 : Math.min(1, window.innerHeight / 936),
    };
  };
  const [layout, setLayout] = useState(readLayout);

  useEffect(() => {
    const onResize = () => setLayout(readLayout());
    window.addEventListener("resize", onResize);
    onResize();
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return layout;
}

function App() {
  const { compact, verticalScale } = useStageLayout();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Energy Management Dashboard";
    return () => {
      document.title = previousTitle;
    };
  }, []);
  const [barMode, setBarMode] = useState("Daily");
  const [cumulativeMode, setCumulativeMode] = useState("MTD");
  const [toastVisible, setToastVisible] = useState(false);

  const stageClass = compact
    ? "mx-auto flex min-h-screen w-full flex-col gap-[10px] bg-[#f0f2f5] p-2"
    : "flex h-[936px] w-full flex-col gap-[10px] bg-[#f0f2f5] p-2";
  const row1Class = compact
    ? "grid shrink-0 grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[10px]"
    : "grid h-[140px] shrink-0 grid-cols-6 gap-[10px]";
  const row2Class = compact
    ? "grid shrink-0 grid-cols-1 gap-[10px]"
    : "grid h-[285px] shrink-0 grid-cols-[45fr_55fr] gap-[10px]";
  const row3Class = compact
    ? "grid shrink-0 grid-cols-1 gap-[10px]"
    : "grid h-[255px] shrink-0 grid-cols-[29fr_31fr_40fr] gap-[10px]";
  const chartCardClass = compact ? "h-[300px]" : "";
  const row3CardClass = compact ? "h-[260px]" : "";

  const handleExport = () => {
    setToastVisible(true);
    window.setTimeout(() => setToastVisible(false), 2200);
  };

  return (
    <main className={`${compact ? "min-h-screen overflow-auto" : "h-screen overflow-hidden"} bg-[#f0f2f5] font-sans antialiased [&_.recharts-wrapper:focus]:outline-none [&_.recharts-surface:focus]:outline-none [&_.recharts-wrapper_*:focus]:outline-none`}>
      <div
        className={stageClass}
        style={compact ? undefined : { transform: `scaleY(${verticalScale})`, transformOrigin: "top center" }}
      >
        <div className="flex h-8 shrink-0 items-center justify-end">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-[7px] rounded-md border-0 bg-[#16a34a] px-3.5 py-[7px] text-[12px] font-semibold text-white shadow-[0_1px_2px_rgba(16,24,40,0.15)] transition-colors hover:bg-[#128a3e] focus:outline-none focus:ring-0 focus-visible:ring-2 focus-visible:ring-[#16a34a]/30"
          >
            <DownloadIcon />
            Export Report
          </button>
        </div>

        <section className={row1Class}>
          <div className={`${CARD} ${compact ? "min-h-[130px]" : ""}`}>
            <MetricHeader icon={<BoltIcon className="h-[22px] w-[22px] text-[#2478e4]" />} title="Total Energy Consumption" />
            <div className="mt-2 whitespace-nowrap text-[19px] font-bold text-[#22314e]">
              1,245,680 <small className="text-[10px] font-semibold text-[#4a5568]">kWh</small>
            </div>
            <div className="mt-auto flex items-end justify-between gap-1.5">
              <span className="truncate text-[10px] text-[#8a94a6]">Target: 1,350,000 kWh</span>
              <span className="shrink-0 text-right text-[10.5px]"><Delta>▼ 7.73%</Delta><span className="mt-px block text-[9px] text-[#8a94a6]">vs Target</span></span>
            </div>
          </div>

          <div className={`${CARD} ${compact ? "min-h-[130px]" : ""}`}>
            <MetricHeader icon={<TargetIcon />} title="Energy Target" />
            <div className="mt-2 whitespace-nowrap text-[19px] font-bold text-[#22314e]">
              1,350,000 <small className="text-[10px] font-semibold text-[#4a5568]">kWh</small>
            </div>
            <div className="mt-auto flex items-center gap-1.5 text-[10px] text-[#8a94a6]"><CalendarIcon />Monthly Target</div>
          </div>

          <div className={`${CARD} ${compact ? "min-h-[130px]" : ""}`}>
            <MetricHeader centered title="Target Achievement" />
            <div className="flex min-h-0 flex-1 items-center justify-center gap-3">
              <AchievementRing />
              <span className="text-[9.5px] leading-[1.5] text-[#8a94a6]">Achieved<br />vs Target</span>
            </div>
          </div>

          <div className={`${CARD} ${compact ? "min-h-[130px]" : ""}`}>
            <MetricHeader icon={<CostIcon className="h-[22px] w-[22px] text-[#9c27b0]" />} title="Energy Cost" />
            <div className="mt-2 whitespace-nowrap text-[19px] font-bold text-[#22314e]">PKR 24.68 M</div>
            <div className="mt-auto flex items-end justify-between gap-1.5">
              <span className="truncate text-[10px] text-[#8a94a6]">Target: PKR 28.00 M</span>
              <span className="shrink-0 text-right text-[10.5px]"><Delta>▼ 11.86%</Delta><span className="mt-px block text-[9px] text-[#8a94a6]">vs Target</span></span>
            </div>
          </div>

          <div className={`${CARD} ${compact ? "min-h-[130px]" : ""}`}>
            <MetricHeader icon={<GaugeIcon />} title="Specific Energy (SEC)" />
            <div className="mt-2 whitespace-nowrap text-[19px] font-bold text-[#22314e]">0.145 <small className="text-[10px] font-semibold text-[#4a5568]">kWh/kg</small></div>
            <div className="mt-auto flex items-end justify-between gap-1.5">
              <span className="truncate text-[10px] text-[#8a94a6]">Target: 0.160 kWh/kg</span>
              <span className="shrink-0 text-right text-[10.5px]"><Delta>▼ 9.38%</Delta><span className="mt-px block text-[9px] text-[#8a94a6]">vs Target</span></span>
            </div>
          </div>

          <div className={`${CARD} ${compact ? "min-h-[130px]" : ""}`}>
            <MetricHeader icon={<CloudIcon className="h-[22px] w-[22px] text-[#1a9e4b]" />} title="CO₂ Emissions" />
            <div className="mt-2 whitespace-nowrap text-[19px] font-bold text-[#22314e]">892.45 <small className="text-[10px] font-semibold text-[#4a5568]">tCO₂</small></div>
            <div className="mt-auto flex items-end justify-between gap-1.5">
              <span className="truncate text-[10px] text-[#8a94a6]">Target: 1,050 tCO₂</span>
              <span className="shrink-0 text-right text-[10.5px]"><Delta>▼ 15.02%</Delta><span className="mt-px block text-[9px] text-[#8a94a6]">vs Target</span></span>
            </div>
          </div>
        </section>

        <section className={row2Class}>
          <div className={`${CARD} ${chartCardClass}`}>
            <PanelHeader
              title="Energy Consumption vs Target"
              right={<SelectControl value={barMode} options={["Daily", "Weekly", "Monthly"]} onChange={setBarMode} />}
            />
            <Legend dashed />
            <div className="min-h-0 flex-1">
              <ConsumptionChart mode={barMode} />
            </div>
          </div>

          <div className={`${CARD} ${chartCardClass}`}>
            <PanelHeader
              title="Cumulative Energy (MTD)"
              right={<SelectControl value={cumulativeMode} options={["MTD", "Last Month"]} onChange={setCumulativeMode} />}
            />
            <Legend
              dashed
              items={[
                { label: "Actual Cumulative (kWh)", color: COLORS.blue },
                { label: "Target Cumulative (kWh)", color: COLORS.green },
              ]}
            />
            <div className="flex min-h-0 flex-1 gap-3">
              <div className="min-w-0 flex-1"><CumulativeChart mode={cumulativeMode} /></div>
              <div className="flex w-[150px] shrink-0 flex-col justify-between rounded-lg border border-[#e6e9ef] p-2.5">
                <div><div className="mb-0.5 text-[9.5px] text-[#8a94a6]">Actual (MTD)</div><div className="text-[11.5px] font-bold text-[#2478e4]">1,245,680 kWh</div></div>
                <div><div className="mb-0.5 text-[9.5px] text-[#8a94a6]">Target (MTD)</div><div className="text-[11.5px] font-bold text-[#16a34a]">1,350,000 kWh</div></div>
                <div><div className="mb-0.5 text-[9.5px] text-[#8a94a6]">Variance</div><div className="text-[11.5px] font-bold text-[#16a34a]">104,320 kWh</div></div>
                <div><div className="mb-0.5 text-[9.5px] text-[#8a94a6]">Achievement</div><div className="text-[11.5px] font-bold text-[#2478e4]">92.27%</div></div>
              </div>
            </div>
          </div>
        </section>

        <section className={row3Class}>
          <div className={`${CARD} ${row3CardClass}`}>
            <PanelHeader title="Energy by Source (MTD)" />
            <div className="flex min-h-0 flex-1 items-center gap-3">
              <SourceDonut />
              <SourceLegend />
            </div>
            <div className="mt-1.5 shrink-0 text-center text-[10.5px] font-bold text-[#22314e]">Total: 1,245,680 kWh</div>
          </div>

          <div className={`${CARD} ${row3CardClass}`}>
            <PanelHeader title="Energy by Area (MTD)" unit="kWh" />
            <div className="min-h-0 flex-1"><AreaChartByArea /></div>
          </div>

          <div className={`${CARD} ${row3CardClass}`}>
            <PanelHeader title="Target Achievement by Area" />
            <AchievementTable />
          </div>
        </section>

        <section className={`${CARD} min-h-0 flex-1 ${compact ? "min-h-[250px]" : ""}`}>
          <div className="mb-2.5 shrink-0 text-[13px] font-bold text-[#22314e]">Other Key Energy KPIs (MTD)</div>
          <div className={compact ? "grid flex-1 grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-[10px]" : "grid min-h-0 flex-1 grid-cols-6 gap-[10px]"}>
            <MetricCard icon={<PeakDemandIcon />} title="Peak Demand" value="1,850" unit="kW" target="Target: 2,000 kW" delta="▼ 7.50%" />
            <MetricCard icon={<GaugeIcon className="h-5 w-5" color="#e5484d" />} title="Load Factor" value="68.45%" target="Target: 70.00%" delta="▼ 2.21%" tone="bad" />
            <MetricCard icon={<PowerFactorIcon />} title="Power Factor (Avg.)" value="0.96" target="Target: 0.95" delta="▲ 1.05%" />
            <MetricCard icon={<EnergyIntensityIcon />} title="Energy Intensity" value="0.145" unit="kWh/kg" target="Target: 0.160 kWh/kg" delta="▼ 9.38%" />
            <MetricCard icon={<CostIcon className="h-5 w-5 text-[#9c27b0]" />} title="Energy Cost per Unit" value="PKR 19.82" unit="/kWh" target="Target: PKR 22.00 /kWh" delta="▼ 9.91%" />
            <MetricCard icon={<LeafIcon />} title="CO₂ Intensity" value="0.104" unit="tCO₂ /kWh" target="Target: 0.120 tCO₂/kWh" delta="▼ 13.33%" />
          </div>
        </section>
      </div>

      <div className={`pointer-events-none fixed left-1/2 top-3 z-50 -translate-x-1/2 rounded-md bg-[#22314e] px-4 py-[9px] text-[12px] font-semibold text-white shadow-lg transition-opacity duration-200 ${toastVisible ? "opacity-100" : "opacity-0"}`}>
        Report export started…
      </div>
    </main>
  );
}

export default App;
