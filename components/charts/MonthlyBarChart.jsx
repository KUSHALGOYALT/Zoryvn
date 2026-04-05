"use client";
import { useState } from "react";
import {
  BarChart, Bar, AreaChart, Area, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { fmtCurrency } from "@/lib/utils/format";

const TYPES = ["bar", "area", "line"];
const TYPE_LABELS = { bar: "Bar", area: "Area", line: "Line" };

function Tip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const inc = payload.find((p) => p.dataKey === "income");
  const exp = payload.find((p) => p.dataKey === "expenses");
  const net = (inc?.value ?? 0) - (exp?.value ?? 0);
  return (
    <div className="rounded-2xl px-4 py-3 text-xs shadow-xl"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <p className="font-semibold mb-2" style={{ color: "var(--text2)" }}>{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color || p.fill }} />
          <span style={{ color: "var(--muted)" }}>{p.name}:</span>
          <span className="font-semibold" style={{ color: p.color || p.fill }}>{fmtCurrency(p.value)}</span>
        </div>
      ))}
      <div className="mt-2 pt-2" style={{ borderTop: "1px solid var(--border)" }}>
        <span style={{ color: "var(--muted)" }}>Net: </span>
        <span className="font-semibold" style={{ color: net >= 0 ? "var(--green)" : "var(--red)" }}>
          {net >= 0 ? "+" : ""}{fmtCurrency(net)}
        </span>
      </div>
    </div>
  );
}

const axisProps = {
  tick: { fill: "var(--muted)", fontSize: 11, fontFamily: "inherit" },
  axisLine: false, tickLine: false,
};

export function MonthlyBarChart({ data }) {
  const [type, setType] = useState("bar");
  const common = { data, margin: { top: 6, right: 6, left: -16, bottom: 0 } };

  const renderChart = () => {
    if (type === "bar") return (
      <BarChart {...common} barGap={4}>
        <CartesianGrid stroke="var(--border2)" strokeDasharray="4 4" vertical={false} />
        <XAxis dataKey="month" {...axisProps} />
        <YAxis {...axisProps} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
        <Tooltip content={<Tip />} cursor={{ fill: "var(--border2)" }} />
        <Legend wrapperStyle={{ fontSize: 11, color: "var(--muted)", fontFamily: "inherit" }} />
        <Bar dataKey="income"   name="Income"   fill="var(--green)" radius={[5,5,0,0]} maxBarSize={28} />
        <Bar dataKey="expenses" name="Expenses" fill="var(--red)"   radius={[5,5,0,0]} maxBarSize={28} />
      </BarChart>
    );

    if (type === "area") return (
      <AreaChart {...common}>
        <defs>
          <linearGradient id="mg-inc" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--green)" stopOpacity={0.2} />
            <stop offset="100%" stopColor="var(--green)" stopOpacity={0.01} />
          </linearGradient>
          <linearGradient id="mg-exp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--red)" stopOpacity={0.2} />
            <stop offset="100%" stopColor="var(--red)" stopOpacity={0.01} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="var(--border2)" strokeDasharray="4 4" />
        <XAxis dataKey="month" {...axisProps} />
        <YAxis {...axisProps} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
        <Tooltip content={<Tip />} cursor={{ stroke: "var(--border)", strokeWidth: 1 }} />
        <Legend wrapperStyle={{ fontSize: 11, color: "var(--muted)", fontFamily: "inherit" }} />
        <Area type="monotone" dataKey="income"   name="Income"   stroke="var(--green)" strokeWidth={2} fill="url(#mg-inc)" dot={false} />
        <Area type="monotone" dataKey="expenses" name="Expenses" stroke="var(--red)"   strokeWidth={2} fill="url(#mg-exp)" dot={false} />
      </AreaChart>
    );

    return (
      <LineChart {...common}>
        <CartesianGrid stroke="var(--border2)" strokeDasharray="4 4" />
        <XAxis dataKey="month" {...axisProps} />
        <YAxis {...axisProps} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
        <Tooltip content={<Tip />} cursor={{ stroke: "var(--border)", strokeWidth: 1 }} />
        <Legend wrapperStyle={{ fontSize: 11, color: "var(--muted)", fontFamily: "inherit" }} />
        <Line type="monotone" dataKey="income"   name="Income"   stroke="var(--green)" strokeWidth={2.5} dot={{ r: 3.5, fill: "var(--green)", strokeWidth: 0 }} activeDot={{ r: 5 }} />
        <Line type="monotone" dataKey="expenses" name="Expenses" stroke="var(--red)"   strokeWidth={2.5} dot={{ r: 3.5, fill: "var(--red)",   strokeWidth: 0 }} activeDot={{ r: 5 }} />
      </LineChart>
    );
  };

  return (
    <div className="rounded-2xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
        <div>
          <h3 className="font-semibold text-sm" style={{ color: "var(--text)" }}>Monthly Comparison</h3>
          <p className="text-[11px] mt-0.5" style={{ color: "var(--muted)" }}>Income vs Expenses</p>
        </div>
        <div className="flex items-center gap-0.5 p-1 rounded-xl" style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}>
          {TYPES.map((t) => (
            <button key={t} onClick={() => setType(t)}
              className="px-3 py-1 rounded-lg text-[11px] font-semibold transition-all"
              style={{ background: type === t ? "var(--surface)" : "transparent", color: type === t ? "var(--accent)" : "var(--muted)" }}>
              {TYPE_LABELS[t]}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={210}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
}
