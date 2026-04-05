"use client";
import { useState } from "react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { fmtCurrency } from "@/lib/utils/format";

const PERIODS = ["Last 3 Months", "Last 6 Months", "This Year"];

function Tip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl px-3 py-2 text-[11px] shadow-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <p className="font-semibold mb-1.5" style={{ color: "var(--text2)" }}>{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2 mb-0.5">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.color || p.stroke }} />
          <span style={{ color: "var(--muted)" }}>{p.name}:</span>
          <span className="font-semibold" style={{ color: p.color || p.stroke }}>{fmtCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

export function BalanceTrendChart({ data }) {
  const [period, setPeriod] = useState("Last 6 Months");
  const [open, setOpen] = useState(false);

  const axisProps = {
    tick: { fill: "var(--muted)", fontSize: 10, fontFamily: "inherit" },
    axisLine: false, tickLine: false,
  };

  const getFilteredData = () => {
    if (period === "Last 3 Months") return data.slice(-3);
    if (period === "Last 6 Months") return data.slice(-6);
    return data;
  };
  const displayData = getFilteredData();

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-sm" style={{ color: "var(--text)" }}>Financial Performance</h3>
          <p className="text-[11px] mt-0.5" style={{ color: "var(--muted)" }}>Income vs Expenses Analysis</p>
        </div>
        {/* Period selector */}
        <div className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            className="px-3 py-1.5 rounded-xl text-[12px] font-medium flex items-center gap-2 transition-all hover:shadow-sm"
            style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text2)" }}
          >
            {period}
            <span className="text-[var(--muted)]">▾</span>
          </button>
          {open && (
            <div
              className="absolute right-0 top-10 z-50 rounded-xl overflow-hidden shadow-xl"
              style={{ background: "var(--surface)", border: "1px solid var(--border)", minWidth: 150 }}
            >
              {PERIODS.map((p) => (
                <button
                  key={p}
                  onClick={() => { setPeriod(p); setOpen(false); }}
                  className="w-full px-4 py-2 text-[12px] text-left font-medium transition-colors hover:bg-[var(--bg2)]"
                  style={{ color: period === p ? "var(--accent)" : "var(--text)" }}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={displayData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1366D9" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#1366D9" stopOpacity={0.01} />
            </linearGradient>
            <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E53535" stopOpacity={0.08} />
              <stop offset="100%" stopColor="#E53535" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border2)" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" {...axisProps} />
          <YAxis {...axisProps} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<Tip />} cursor={{ stroke: "var(--border)", strokeWidth: 1 }} />
          <Legend wrapperStyle={{ fontSize: 11, color: "var(--muted)", paddingTop: 10 }} />
          <Area type="monotone" dataKey="income" name="Monthly Income" stroke="#1366D9" strokeWidth={2} fill="url(#gradIncome)" dot={false} />
          <Area type="monotone" dataKey="expenses" name="Monthly Expenses" stroke="#E53535" strokeWidth={1.5} strokeDasharray="4 2" fill="url(#gradExpenses)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
