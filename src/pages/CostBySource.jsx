import { useEffect, useRef, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  LabelList,
} from "recharts";

/* ================= COLORS ================= */
const C = {
  blue: "#1e78f5",
  green: "#0ea352",
  orange: "#f8991c",
  navy: "#1e2a5e",
  muted: "#8b94a3",
  pos: "#12a150",
  purple: "#7c3aed",
};

/* ================= SHARED STYLES ================= */
const CARD =
  "bg-white border border-[#e4e8f0] rounded-[10px] shadow-[0_1px_2px_rgba(16,24,40,0.05),0_1px_3px_rgba(16,24,40,0.07)] px-2 py-1.5 min-w-0 min-h-0 flex flex-col";

/* ================= ICONS ================= */
const Svg = ({ s = 16, children }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const ICONS = {
  rupee: (s) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 244.948 244.948"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M122.474,0C54.948,0,0.008,54.951,0.008,122.477s54.94,122.471,122.466,122.471S244.94,189.997,244.94,122.471S190,0,122.474,0z M122.474,222.213c-55.005,0-99.752-44.742-99.752-99.742c0-55.011,44.747-99.752,99.752-99.752s99.752,44.742,99.752,99.752C222.221,177.477,177.479,222.213,122.474,222.213z" />
      <path d="M113.739,180.659c-6.092-0.228-11.438-0.881-16.023-1.958c-4.596-1.093-8.175-2.35-10.742-3.758l6.255-18.324c1.92,1.175,4.618,2.295,8.088,3.361c3.47,1.061,7.615,1.822,12.423,2.252v-32.547c-3.312-1.485-6.598-3.144-9.856-4.966c-3.258-1.817-6.168-3.998-8.735-6.57c-2.567-2.562-4.629-5.624-6.173-9.208c-1.545-3.584-2.322-7.821-2.322-12.744c0-9.192,2.431-16.323,7.294-21.403c4.857-5.069,11.46-8.354,19.793-9.85V50.344h16.671v13.951c4.699,0.31,8.817,0.946,12.341,1.909c3.525,0.946,6.783,2.067,9.774,3.329l-5.771,17.672c-1.817-0.848-4.112-1.702-6.891-2.562c-2.779-0.848-5.929-1.485-9.459-1.92v30.122c3.312,1.501,6.652,3.182,10.019,5.047c3.361,1.882,6.353,4.096,8.974,6.652c2.616,2.578,4.754,5.586,6.413,9.067c1.653,3.481,2.486,7.604,2.486,12.417c0,9.839-2.486,17.497-7.457,23.002c-4.966,5.504-11.776,9.045-20.429,10.644v14.914h-16.671L113.739,180.659L113.739,180.659z M107.484,94.341c0,3.225,1.251,5.918,3.764,8.055c2.513,2.148,5.64,4.15,9.382,5.978v-26.14c-5.026,0.228-8.48,1.458-10.34,3.72C108.42,88.205,107.484,91.006,107.484,94.341z M137.459,148.274c0-3.389-1.36-6.162-4.085-8.316c-2.725-2.159-6.01-4.145-9.861-5.945v28.218c4.705-0.538,8.202-2.012,10.503-4.438C136.311,155.361,137.459,152.19,137.459,148.274z" />
    </svg>
  ),
  grid: (s) => (
    <Svg s={s}>
      <path d="M9 20L11 6h2l2 14" />
      <path d="M8 20h8" />
      <path d="M10.6 9.5h2.8" />
      <path d="M10.1 13h3.8" />
      <path d="M9.6 16.5h4.8" />
      <path d="M12 6V3.5" />
      <path d="M9 3.5h6" />
    </Svg>
  ),
  solar: (s) => (
    <Svg s={s}>
      <circle cx="12" cy="8" r="2.6" />
      <path d="M12 3.6V2.6M8.2 5.4l-.8-.8M15.8 5.4l.8-.8M7.2 8H6M18 8h-1.2" />
      <path d="M7 13h10l1.6 6H5.4z" />
      <path d="M9.6 13l-.8 6M14.4 13l.8 6M6.2 16h11.6" />
    </Svg>
  ),
  gen: (s) => (
    <Svg s={s}>
      <rect x="4" y="9" width="16" height="10" rx="2" />
      <path d="M8 9V6h5v3" />
      <circle cx="9" cy="14" r="2" />
      <path d="M14 12.5h4M14 15.5h4" />
    </Svg>
  ),
  pct: (s) => (
    <Svg s={s}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 15l6-6" />
      <circle cx="9.3" cy="9.3" r="1.4" />
      <circle cx="14.7" cy="14.7" r="1.4" />
    </Svg>
  ),
  up: (s) => (
    <Svg s={s}>
      <path d="M4 20h16" />
      <path d="M7 16l4-5 3 3 5-6" />
      <path d="M15 8h4v4" />
    </Svg>
  ),
  down: (s) => (
    <Svg s={s}>
      <path d="M12 5v13" />
      <path d="M6 12l6 6 6-6" />
    </Svg>
  ),
  coin: (s) => (
    <Svg s={s}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8" />
      <path d="M14.5 9.6c-.6-.7-1.5-1.1-2.5-1.1-1.6 0-2.9.9-2.9 2.1 0 2.6 5.8 1.7 5.8 4.3 0 1.2-1.3 2.1-2.9 2.1-1 0-1.9-.4-2.5-1.1" />
    </Svg>
  ),
  leaf: (s) => (
    <Svg s={s}>
      <path d="M6 18C6 10 12 6 19 5c-.5 7-4 13-13 13z" />
      <path d="M6 18c2-5 6-9 10-10" />
    </Svg>
  ),
  info: (s) => (
    <Svg s={s}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 7.8v.2" />
    </Svg>
  ),
};

/* ================= CENTRAL DATA ================= */
const DATA = {
  kpis: [
    { label: "Total Energy Cost (MTD)", value: "PKR 24.68 M", delta: "5.21%", icon: "rupee", color: C.blue },
    { label: "Grid Cost", value: "PKR 15.49 M", delta: "4.32%", icon: "grid", color: C.blue },
    { label: "Solar Cost", value: "PKR 6.32 M", delta: "12.4%", icon: "solar", color: C.orange },
    { label: "Generator Cost", value: "PKR 2.87 M", delta: "8.76%", icon: "gen", color: C.orange },
    { label: "Avg. Energy Cost", value: "PKR 19.82", unit: "/kWh", delta: "4.11%", icon: "pct", color: C.orange },
  ],
  mtd: {
    center: ["PKR", "24.68 M", "Total Cost"],
    slices: [
      { name: "Grid", pct: 62.7, val: "PKR 15.49 M", color: C.blue },
      { name: "Solar", pct: 25.6, val: "PKR 6.32 M", color: C.green },
      { name: "Generator", pct: 11.7, val: "PKR 2.87 M", color: C.orange },
    ],
  },
  day: {
    dates: ["26 May 2025", "25 May 2025", "24 May 2025", "23 May 2025"],
    byDate: {
      "26 May 2025": {
        total: "82,456",
        slices: [
          { name: "Grid", pct: 62.4, val: "PKR 51,395", color: C.blue },
          { name: "Solar", pct: 25.1, val: "PKR 20,660", color: C.green },
          { name: "Generator", pct: 12.5, val: "PKR 10,401", color: C.orange },
        ],
      },
      "25 May 2025": {
        total: "79,860",
        slices: [
          { name: "Grid", pct: 63.0, val: "PKR 50,312", color: C.blue },
          { name: "Solar", pct: 24.8, val: "PKR 19,805", color: C.green },
          { name: "Generator", pct: 12.2, val: "PKR 9,743", color: C.orange },
        ],
      },
      "24 May 2025": {
        total: "81,240",
        slices: [
          { name: "Grid", pct: 61.8, val: "PKR 50,206", color: C.blue },
          { name: "Solar", pct: 25.9, val: "PKR 21,041", color: C.green },
          { name: "Generator", pct: 12.3, val: "PKR 9,993", color: C.orange },
        ],
      },
      "23 May 2025": {
        total: "78,410",
        slices: [
          { name: "Grid", pct: 62.9, val: "PKR 49,320", color: C.blue },
          { name: "Solar", pct: 24.5, val: "PKR 19,210", color: C.green },
          { name: "Generator", pct: 12.6, val: "PKR 9,880", color: C.orange },
        ],
      },
    },
  },
  share: {
    center: ["PKR", "24.68 M"],
    slices: [
      { name: "Grid", pct: 62.7, val: "15.49 M", color: C.blue },
      { name: "Solar", pct: 25.6, val: "6.32 M", color: C.green },
      { name: "Generator", pct: 11.7, val: "2.87 M", color: C.orange },
    ],
  },
  trend: {
    Daily: {
      days: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31],
      yMax: 1.5,
      yTicks: [0, 0.3, 0.6, 0.9, 1.2, 1.5],
      fmt: (v) => (v === 0 ? "0" : v + "M"),
      xTicks: [
        { d: 1, t: "01 May" },
        { d: 5, t: "05 May" },
        { d: 10, t: "10 May" },
        { d: 15, t: "15 May" },
        { d: 20, t: "20 May" },
        { d: 25, t: "25 May" },
        { d: 31, t: "31 May" },
      ],
      series: [
        { name: "Grid Cost", color: C.blue, vals: [0.9, 0.99, 1.03, 1.06, 1.08, 1.07, 1.08, 1.07, 1.06, 1.08, 1.17, 1.22, 1.22, 1.25, 1.3, 1.37] },
        { name: "Solar Cost", color: C.green, vals: [0.35, 0.41, 0.46, 0.49, 0.52, 0.55, 0.57, 0.58, 0.57, 0.55, 0.62, 0.65, 0.64, 0.68, 0.72, 0.76] },
        { name: "Generator Cost", color: C.orange, vals: [0.15, 0.17, 0.19, 0.21, 0.23, 0.25, 0.26, 0.27, 0.26, 0.25, 0.28, 0.31, 0.29, 0.31, 0.33, 0.34] },
      ],
    },
    Weekly: {
      idx: [0, 1, 2, 3],
      labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
      yMax: 6,
      yTicks: [0, 1.5, 3, 4.5, 6],
      fmt: (v) => (v === 0 ? "0" : v + "M"),
      series: [
        { name: "Grid Cost", color: C.blue, vals: [3.6, 3.7, 4.6, 5.9] },
        { name: "Solar Cost", color: C.green, vals: [1.6, 1.7, 2.2, 2.8] },
        { name: "Generator Cost", color: C.orange, vals: [0.8, 0.9, 1.2, 1.6] },
      ],
    },
    Monthly: {
      idx: [0, 1, 2, 3],
      labels: ["Feb", "Mar", "Apr", "May"],
      yMax: 20,
      yTicks: [0, 5, 10, 15, 20],
      fmt: (v) => (v === 0 ? "0" : v + "M"),
      series: [
        { name: "Grid Cost", color: C.blue, vals: [17.4, 16.9, 16.32, 15.49] },
        { name: "Solar Cost", color: C.green, vals: [7.9, 7.6, 7.21, 6.32] },
        { name: "Generator Cost", color: C.orange, vals: [3.4, 3.3, 3.14, 2.87] },
      ],
    },
  },
  weekly: {
    Weekly: { labels: ["Week 1", "Week 2", "Week 3", "Week 4"], g: [3.6, 3.7, 4.6, 5.9], s: [1.6, 1.7, 2.2, 2.8], n: [0.8, 0.9, 1.2, 1.6] },
    Monthly: { labels: ["Jan", "Feb", "Mar", "Apr", "May"], g: [5.2, 5.4, 5.1, 5.6, 5.9], s: [2.2, 2.3, 2.4, 2.5, 2.8], n: [1.1, 1.0, 1.0, 0.9, 1.0] },
  },
  breakdown: {
    cols: ["Source", "Energy (MWh)", "% of Total", "Cost (PKR)", "Avg. Tariff (PKR/kWh)"],
    rows: [
      { dot: C.blue, cells: ["Grid", "774,455", "62.7%", "15,489,000", "19.99"] },
      { dot: C.green, cells: ["Solar", "316,598", "25.6%", "6,317,800", "19.96"] },
      { dot: C.orange, cells: ["Generator", "154,627", "11.7%", "2,870,200", "18.57"] },
    ],
    total: ["Total", "1,245,680", "100%", "24,677,000", "19.82"],
  },
  comparison: {
    cols: ["Source", "Last Month (PKR)", "This Month (PKR)", "Change", "% Change"],
    rows: [
      { icon: "grid", color: C.blue, cells: ["Grid", "16.32 M", "15.49 M", "-0.83 M", "▼ 5.09%"] },
      { icon: "solar", color: C.orange, cells: ["Solar", "7.21 M", "6.32 M", "-0.89 M", "▼ 12.34%"] },
      { icon: "gen", color: C.orange, cells: ["Generator", "3.14 M", "2.87 M", "-0.27 M", "▼ 8.60%"] },
    ],
    total: ["Total", "26.67 M", "24.68 M", "-1.99 M", "▼ 5.21%"],
  },
  tariff: [
    { name: "Grid", value: 19.99, color: C.blue },
    { name: "Solar", value: 19.96, color: C.green },
    { name: "Generator", value: 18.57, color: C.orange },
  ],
  insights: [
    { icon: "up", color: C.pos, text: "Solar cost reduced by 12.4% compared to last month" },
    { icon: "down", color: C.blue, text: "Grid cost decreased by 5.0% due to load optimization" },
    { icon: "coin", color: C.orange, text: "Total energy cost reduced by 5.21% (PKR 1.99 M)" },
    { icon: "leaf", color: C.pos, text: "Solar contribution in total energy cost: 25.6%" },
    { icon: "info", color: C.blue, text: "Consider increasing solar share to further reduce cost" },
  ],
};

const SOURCES = [
  { n: "Grid Cost", c: C.blue },
  { n: "Solar Cost", c: C.green },
  { n: "Generator Cost", c: C.orange },
];

/* ================= MEASUREMENT HOOK ================= */
function useMeasure() {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      setSize({ width: r.width, height: r.height });
    });
    ro.observe(node);
    return () => ro.disconnect();
  }, []);
  return [ref, size];
}

/* ================= SMALL COMPONENTS ================= */
function KpiCard({ k }) {
  return (
    <div className={`${CARD} flex-row items-center gap-2 max-[1000px]:h-[86px]`}>
      <div className="flex-none" style={{ color: k.color }}>
        {ICONS[k.icon](32)}
      </div>
      <div className="min-w-0">
        <div className="text-[12.5px] font-bold text-[#1e2a5e] whitespace-nowrap">{k.label}</div>
        <div className="text-xl font-extrabold text-[#1e2a5e] tracking-tight whitespace-nowrap leading-tight">
          {k.value}
          {k.unit && <small className="text-[11px] font-extrabold text-[#1e2a5e]"> {k.unit}</small>}
        </div>
        <div className="text-[11px] text-[#8b94a3] whitespace-nowrap">
          <b className="text-[#12a150] font-bold">▼ {k.delta}</b> vs Last Month
        </div>
      </div>
    </div>
  );
}

/* shared tooltip for all recharts */
function Tip({ active, payload, fmt }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      style={{
        background: "rgba(30,42,94,0.94)",
        border: "1px solid rgba(255,255,255,0.14)",
        borderRadius: 8,
        fontSize: 12,
        color: "#fff",
        padding: "6px 9px",
      }}
    >
      {payload.map((p, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: p.color || p.payload?.color || p.fill }} />
          <span style={{ whiteSpace: "nowrap" }}>{p.name}</span>
          <span style={{ marginLeft: "auto", fontWeight: 700, paddingLeft: 12, whiteSpace: "nowrap" }}>
            {p.payload?.val ? `${p.value}% · ${p.payload.val}` : fmt ? fmt(p.value) : p.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function Donut({ slices, center }) {
  const [ref, size] = useMeasure();
  const s = Math.max(0, Math.floor(Math.min(size.width, size.height)));
  const three = center.length === 3;
  // Donut center text is black: the main value is extra-bold, the rest semibold
  const cls = (i) =>
    three
      ? i === 1
        ? "text-black font-extrabold"
        : "text-black font-semibold"
      : i === 0
        ? "text-black font-semibold"
        : "text-black font-extrabold";
  return (
    <div className="flex-none h-full w-auto aspect-square max-w-[52%] min-w-0 flex items-center justify-center" ref={ref}>
      {s > 0 && (
        <div className="relative flex-none" style={{ width: s, height: s }}>
          <PieChart width={s} height={s}>
            <Pie
              data={slices}
              dataKey="pct"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="70%"
              outerRadius="94%"
              paddingAngle={3}
              stroke="none"
            >
              {slices.map((x) => (
                <Cell key={x.name} fill={x.color} />
              ))}
            </Pie>
            <Tooltip content={<Tip />} />
          </PieChart>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            {center.map((ln, i) => (
              <span key={ln + i} className={`${cls(i)} leading-tight`} style={{ fontSize: i === 1 ? s * 0.095 : s * 0.058 }}>
                {ln}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Legend({ slices }) {
  return (
    <div className="flex flex-col justify-center gap-2.5 flex-1 min-w-0">
      {slices.map((s) => (
        <div className="flex items-start gap-1.5" key={s.name}>
          <span className="w-[11px] h-[11px] rounded-[2.5px] flex-none mt-0.5" style={{ background: s.color }} />
          <span className="text-xs font-semibold text-[#3c4763] flex-1 whitespace-nowrap">{s.name}</span>
          <span className="text-right">
            <div className="text-xs font-bold text-[#1e2a5e]">{s.pct}%</div>
            <div className="text-[10px] text-[#8b94a3] mt-px">{s.val}</div>
          </span>
        </div>
      ))}
    </div>
  );
}

function DonutWrap({ slices, center }) {
  return (
    <div className="flex items-center gap-3 flex-1 min-h-0 min-w-0">
      <Donut slices={slices} center={center} />
      <Legend slices={slices} />
    </div>
  );
}

function Select({ value, options, onChange }) {
  return (
    <div className="relative flex-none">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none border border-[#dfe4ee] rounded-md bg-white pl-2 pr-5 py-1 font-sans text-[11px] font-semibold text-[#1e2a5e] cursor-pointer"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <svg
        className="w-2 h-1.5 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#667788]"
        viewBox="0 0 8 6"
        fill="none"
      >
        <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
      </svg>
    </div>
  );
}

function Card({ title, right, children, className = "" }) {
  return (
    <section className={`${CARD} ${className}`}>
      <div className="flex items-center justify-between gap-1.5 mb-1 flex-none">
        <div className="text-[14px] font-bold text-[#1e2a5e] whitespace-nowrap overflow-hidden text-ellipsis">
          {title}
        </div>
        {right && <span className="flex-none">{right}</span>}
      </div>
      {children}
    </section>
  );
}

function HLegend({ square }) {
  return (
    <div className="flex justify-center items-center gap-3.5 mb-0.5 flex-none">
      {SOURCES.map((x) => (
        <span className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#5b6b85] whitespace-nowrap" key={x.n}>
          {square ? (
            <span className="w-2.5 h-2.5 rounded-[2px] inline-block" style={{ background: x.c }} />
          ) : (
            <span className="w-[18px] h-0.5 rounded-[1px] relative inline-block" style={{ background: x.c }}>
              <i
                className="absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-full -translate-x-1/2 -translate-y-1/2"
                style={{ background: x.c }}
              />
            </span>
          )}
          {x.n}
        </span>
      ))}
    </div>
  );
}

/* ================= TABLES ================= */
const TH = "bg-[#f3f6fa] text-[#61708b] font-semibold px-1.5 py-1 text-[10px] border-b border-[#e4e8f0] whitespace-nowrap";
const TD = "px-1.5 py-1 border-b border-[#edf1f7] whitespace-nowrap font-medium";
const TOTAL_ROW = "[&>td]:bg-[#f3f6fa] [&>td]:font-bold";

function BreakdownTable() {
  const t = DATA.breakdown;
  return (
    <div className="flex-1 min-h-0 overflow-auto">
      <table className="w-full border-collapse text-[11px] text-[#1e2a5e]">
        <thead>
          <tr>
            {t.cols.map((c, i) => (
              <th key={c} className={`${TH} ${i > 0 ? "text-right" : "text-left"}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((r) => (
            <tr key={r.cells[0]}>
              <td className={TD}>
                <span className="inline-block w-[7px] h-[7px] rounded-full mr-1 align-[1px]" style={{ background: r.dot }} />
                {r.cells[0]}
              </td>
              {r.cells.slice(1).map((c, i) => (
                <td key={i} className={`${TD} text-right`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
          <tr className={TOTAL_ROW}>
            <td className={TD}>{t.total[0]}</td>
            {t.total.slice(1).map((c, i) => (
              <td key={i} className={`${TD} text-right`}>
                {c}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function ComparisonTable() {
  const t = DATA.comparison;
  const green = { color: C.pos, fontWeight: 600 };
  const cell = (c, i) => (
    <td key={i} className={`${TD} text-right`} style={i >= 2 ? green : undefined}>
      {c}
    </td>
  );
  return (
    <div className="flex-1 min-h-0 overflow-auto">
      <table className="w-full border-collapse text-[11px] text-[#1e2a5e]">
        <thead>
          <tr>
            {t.cols.map((c, i) => (
              <th key={c} className={`${TH} ${i > 0 ? "text-right" : "text-left"}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((r) => (
            <tr key={r.cells[0]}>
              <td className={TD}>
                <span className="inline-flex align-[-2px] mr-1" style={{ color: r.color }}>
                  {ICONS[r.icon](10)}
                </span>
                {r.cells[0]}
              </td>
              {r.cells.slice(1).map(cell)}
            </tr>
          ))}
          <tr className={TOTAL_ROW}>
            <td className={TD}>{t.total[0]}</td>
            {t.total.slice(1).map(cell)}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/* ================= CHARTS (recharts) ================= */
function ChartHost({ label, render }) {
  const [ref, size] = useMeasure();
  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {label && <div className="text-[10px] text-[#8b94a3] flex-none mb-px">{label}</div>}
      <div className="flex-1 min-h-0" ref={ref}>
        {size.width > 1 && size.height > 1 ? render(size.width, size.height) : null}
      </div>
    </div>
  );
}

function TrendChart({ w, h, mode }) {
  const t = DATA.trend[mode];
  const daily = mode === "Daily";
  const data = t.series[0].vals.map((_, i) => ({
    x: daily ? t.days[i] : t.labels[i],
    [t.series[0].name]: t.series[0].vals[i],
    [t.series[1].name]: t.series[1].vals[i],
    [t.series[2].name]: t.series[2].vals[i],
  }));
  return (
    <LineChart width={w} height={h} data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
      <CartesianGrid vertical={false} stroke="#e7ebf2" strokeWidth={1} />
      <XAxis
        dataKey="x"
        type={daily ? "number" : "category"}
        domain={daily ? [1, 31] : undefined}
        ticks={daily ? [1, 5, 10, 15, 20, 25, 31] : undefined}
        tickFormatter={(v) => (daily ? (t.xTicks.find((x) => x.d === v)?.t ?? "") : v)}
        tickLine={false}
        axisLine={{ stroke: "#cbd5e1" }}
        tick={{ fontSize: 10, fill: C.muted }}
        interval={0}
      />
      <YAxis
        domain={[0, t.yMax]}
        ticks={t.yTicks}
        tickFormatter={(v) => t.fmt(v)}
        tickLine={false}
        axisLine={false}
        tick={{ fontSize: 10, fill: C.muted }}
        width={34}
      />
      <Tooltip content={<Tip fmt={(v) => t.fmt(v)} />} cursor={{ stroke: "#cbd5e1", strokeDasharray: "3 3" }} />
      {t.series.map((s) => (
        <Line
          key={s.name}
          type="monotone"
          dataKey={s.name}
          stroke={s.color}
          strokeWidth={1.6}
          dot={{ r: 2, fill: s.color, stroke: s.color, strokeWidth: 0 }}
          activeDot={{ r: 3.5 }}
        />
      ))}
    </LineChart>
  );
}

function StackChart({ w, h, mode }) {
  const t = DATA.weekly[mode];
  const data = t.labels.map((l, i) => ({
    label: l,
    "Grid Cost": t.g[i],
    "Solar Cost": t.s[i],
    "Generator Cost": t.n[i],
  }));
  return (
    <BarChart width={w} height={h} data={data} margin={{ top: 6, right: 6, left: -10, bottom: 0 }}>
      <CartesianGrid vertical={false} stroke="#e7ebf2" strokeWidth={1} />
      <XAxis
        dataKey="label"
        tickLine={false}
        axisLine={{ stroke: "#cbd5e1" }}
        tick={{ fontSize: 10, fill: C.muted }}
        interval={0}
      />
      <YAxis
        domain={[0, 11]}
        ticks={[0, 2, 4, 6, 8, 10]}
        tickLine={false}
        axisLine={false}
        tick={{ fontSize: 10, fill: C.muted }}
        width={34}
      />
      <Tooltip content={<Tip fmt={(v) => v + "M"} />} cursor={{ fill: "rgba(30,42,94,0.05)" }} />
      <Bar dataKey="Grid Cost" stackId="1" fill={C.blue} maxBarSize={28} />
      <Bar dataKey="Solar Cost" stackId="1" fill={C.green} maxBarSize={28} />
      <Bar dataKey="Generator Cost" stackId="1" fill={C.orange} maxBarSize={28} />
    </BarChart>
  );
}

function TariffChart({ w, h }) {
  const data = DATA.tariff.map((d) => ({ name: d.name, value: d.value, fill: d.color }));
  return (
    <BarChart width={w} height={h} data={data} margin={{ top: 16, right: 6, left: -10, bottom: 0 }}>
      <CartesianGrid vertical={false} stroke="#e7ebf2" strokeWidth={1} />
      <XAxis
        dataKey="name"
        tickLine={false}
        axisLine={{ stroke: "#cbd5e1" }}
        tick={{ fontSize: 10, fill: C.muted }}
        interval={0}
      />
      <YAxis
        domain={[0, 25]}
        ticks={[0, 5, 10, 15, 20, 25]}
        tickLine={false}
        axisLine={false}
        tick={{ fontSize: 10, fill: C.muted }}
        width={34}
      />
      <Tooltip content={<Tip />} cursor={{ fill: "rgba(30,42,94,0.05)" }} />
      <Bar dataKey="value" maxBarSize={36} radius={[2, 2, 0, 0]}>
        {data.map((d) => (
          <Cell key={d.name} fill={d.fill} />
        ))}
        <LabelList dataKey="value" position="top" style={{ fontSize: 11, fill: C.navy, fontWeight: 700 }} />
      </Bar>
    </BarChart>
  );
}

/* ================= PAGE ================= */
export default function CostBySource() {
  const [trend, setTrend] = useState("Daily");
  const [weekly, setWeekly] = useState("Weekly");
  const [date, setDate] = useState(DATA.day.dates[0]);
  const day = DATA.day.byDate[date];

  return (
    <div className="h-dvh w-full bg-[#eef1f5] font-sans p-1.5 flex flex-col gap-1.5 overflow-hidden antialiased text-[#1e2a5e] max-[1000px]:h-auto max-[1000px]:overflow-auto">
      {/* Row 1: KPI cards */}
      <div className="grid gap-1.5 min-h-0 grid-cols-5 h-[86px] flex-none max-[1000px]:h-auto max-[1000px]:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
        {DATA.kpis.map((k) => (
          <KpiCard key={k.label} k={k} />
        ))}
      </div>

      {/* Row 2 */}
      <div className="grid gap-1.5 min-h-0 grid-cols-[302fr_350fr_282fr] flex-[229_1_0] max-[1000px]:grid-cols-1 max-[1000px]:h-auto max-[1000px]:flex-none">
        <Card title="Cost by Source – MTD" className="max-[1000px]:min-h-[250px]">
          <DonutWrap slices={DATA.mtd.slices} center={DATA.mtd.center} />
        </Card>

        <Card
          title="Energy Cost Trend by Source (PKR)"
          className="max-[1000px]:min-h-[250px]"
          right={<Select value={trend} options={["Daily", "Weekly", "Monthly"]} onChange={setTrend} />}
        >
          <HLegend square={false} />
          <ChartHost label="Cost (PKR)" render={(w, h) => <TrendChart w={w} h={h} mode={trend} />} />
        </Card>

        <Card
          title="Cost by Source (Day View)"
          className="max-[1000px]:min-h-[250px]"
          right={<Select value={date} options={DATA.day.dates} onChange={setDate} />}
        >
          <DonutWrap slices={day.slices} center={["PKR", day.total]} />
        </Card>
      </div>

      {/* Row 3 */}
      <div className="grid gap-1.5 min-h-0 grid-cols-[360fr_292fr_282fr] flex-[183_1_0] max-[1000px]:grid-cols-1 max-[1000px]:h-auto max-[1000px]:flex-none">
        <Card title="Cost Breakdown — Source" className="max-[1000px]:min-h-[250px]">
          <BreakdownTable />
        </Card>

        <Card
          title="Cost by Source — Weekly Trend"
          className="max-[1000px]:min-h-[250px]"
          right={<Select value={weekly} options={["Weekly", "Monthly"]} onChange={setWeekly} />}
        >
          <HLegend square />
          <ChartHost label="Cost (M PKR)" render={(w, h) => <StackChart w={w} h={h} mode={weekly} />} />
        </Card>

        <Card title="Cost Share Distribution" className="max-[1000px]:min-h-[250px]">
          <DonutWrap slices={DATA.share.slices} center={DATA.share.center} />
        </Card>
      </div>

      {/* Row 4 */}
      <div className="grid gap-1.5 min-h-0 grid-cols-[360fr_288fr_286fr] flex-[165_1_0] max-[1000px]:grid-cols-1 max-[1000px]:h-auto max-[1000px]:flex-none">
        <Card title="Source Cost Comparison" className="max-[1000px]:min-h-[210px]">
          <ComparisonTable />
        </Card>

        <Card title="Tariff Analysis (PKR/kWh)" className="max-[1000px]:min-h-[210px]">
          <ChartHost render={(w, h) => <TariffChart w={w} h={h} />} />
        </Card>

        <Card title="Key Insights" className="max-[1000px]:min-h-[210px]">
          <div className="bg-[#e9f6ee] rounded-lg px-2.5 py-2 flex flex-col gap-1.5 flex-1 min-h-0 justify-between">
            {DATA.insights.map((it, i) => (
              <div className="flex gap-1.5 items-start" key={i}>
                <span className="flex-none mt-px" style={{ color: it.color }}>
                  {ICONS[it.icon](13)}
                </span>
                <p className="m-0 text-[11px] text-[#2b3a55] font-medium leading-[1.4]">{it.text}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
