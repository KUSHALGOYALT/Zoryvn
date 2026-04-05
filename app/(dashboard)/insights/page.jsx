"use client";
import { useState } from "react";
import {
  Award, Zap, TrendingDown, PiggyBank, BarChart2,
  AlertCircle, CheckCircle, Lightbulb, ShieldAlert,
  Sparkles, ArrowRight, Target, Info,
} from "lucide-react";
import { motion } from "framer-motion";
import { useFinanceStore }    from "@/lib/store/financeStore";
import { useInsights }        from "@/hooks/useInsights";
import { MonthlyBarChart }    from "@/components/charts/MonthlyBarChart";
import { SpendingDonutChart } from "@/components/charts/SpendingDonutChart";
import { BalanceTrendChart }  from "@/components/charts/BalanceTrendChart";
import { fmtCurrency, fmtPct } from "@/lib/utils/format";

/* ─── Sub-components ─────────────────────────────────────────────────── */

function KpiCard({ icon: Icon, title, value, sub, color, tooltip, delay = 0 }) {
  const [tip, setTip] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl p-5 relative cursor-default hover:shadow-md transition-all"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
          <Icon size={16} style={{ color }} />
        </div>
        {tooltip && (
          <div className="relative">
            <button
              onMouseEnter={() => setTip(true)}
              onMouseLeave={() => setTip(false)}
              className="text-[var(--muted)] hover:text-[var(--text)] transition-colors"
            >
              <Info size={13} />
            </button>
            {tip && (
              <motion.div
                initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 top-6 z-50 rounded-xl px-3 py-2 text-[11px] w-48 shadow-xl"
                style={{ background: "var(--text)", color: "var(--bg)", lineHeight: 1.5 }}
              >
                {tooltip}
              </motion.div>
            )}
          </div>
        )}
      </div>
      <p className="text-[11px] font-semibold mb-1" style={{ color: "var(--muted)" }}>{title}</p>
      <p className="font-bold text-xl leading-none mb-1" style={{ color: "var(--text)" }}>{value}</p>
      <p className="text-[11px]" style={{ color: "var(--muted)" }}>{sub}</p>
    </motion.div>
  );
}

function CategoryBar({ category, total, max, color, rank }) {
  const pct = max > 0 ? (total / max) * 100 : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] font-medium w-4 text-right" style={{ color: "var(--muted)" }}>{rank}</span>
      <div className="flex-1">
        <div className="flex justify-between mb-1">
          <span className="text-[12px] font-medium" style={{ color: "var(--text)" }}>{category}</span>
          <span className="text-[12px] font-semibold" style={{ color }}>
            {fmtCurrency(total)}
            <span className="ml-1 text-[10px] font-normal" style={{ color: "var(--muted)" }}>
              ({pct.toFixed(0)}%)
            </span>
          </span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg2)" }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.7, delay: rank * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
          />
        </div>
      </div>
    </div>
  );
}

function CounselCard({ icon: Icon, tag, tagColor, title, sub, action, actionLabel, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl p-5 flex flex-col gap-3 hover:shadow-md transition-all"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${tagColor}12` }}>
          <Icon size={14} style={{ color: tagColor }} />
        </div>
        <span className="text-[9px] font-bold uppercase tracking-[0.15em]" style={{ color: tagColor }}>{tag}</span>
      </div>
      <div>
        <p className="font-semibold text-[14px] mb-1" style={{ color: "var(--text)" }}>{title}</p>
        <p className="text-[11px] leading-relaxed" style={{ color: "var(--muted)" }}>{sub}</p>
      </div>
      <button
        className="flex items-center gap-1 text-[12px] font-semibold hover:gap-2 transition-all"
        style={{ color: tagColor }}
      >
        {action} <ArrowRight size={12} />
      </button>
    </motion.div>
  );
}

import { Select, Button } from "@/components/ui/Primitives";
import { exportCSV, exportJSON } from "@/lib/utils/export";

const CHART_TABS = [
  { key: "Trend",     label: "Wealth Velocity" },
  { key: "Monthly",  label: "Monthly Comparison" },
  { key: "Breakdown",label: "Spending Breakdown" },
];

/* ─── Page ─────────────────────────────────────────────────────────────── */

export default function InsightsPage() {
  const { transactions, role } = useFinanceStore();
  const { monthlyData, topCategories, income, expenses, balance, savingsRate, expenseChange } =
    useInsights(transactions);
  const [tab, setTab] = useState("Trend");
  const [expOpen, setExpOpen] = useState(false);
  const [period, setPeriod] = useState("30"); // 30, 90, 365, all

  const top          = topCategories[0];
  const last         = monthlyData[monthlyData.length - 1] ?? {};
  const prev         = monthlyData[monthlyData.length - 2] ?? {};
  const maxExpense   = topCategories[0]?.total ?? 1;
  const incomeStreams = new Set(transactions.filter(t => t.type === "income").map(t => t.category)).size;
  const avgExpense   = expenses / Math.max(transactions.filter(t => t.type === "expense").length, 1);

  const netFlowMonths = monthlyData.filter(m => m.income > 0).slice(-3);

  return (
    <div className="flex flex-col gap-6 p-8 pb-16 max-w-[1600px] mx-auto" style={{ background: "var(--bg)" }}>

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight uppercase" style={{ color: "var(--text)" }}>
            Financial Insights
          </h1>
          <p className="text-[13px] mt-0.5 flex items-center gap-1.5" style={{ color: "var(--muted)" }}>
            <Sparkles size={12} style={{ color: "var(--accent)" }} />
            AI-generated wealth intelligence based on your portfolio activity.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="365">Last 1 Year</option>
            <option value="all">All Time</option>
          </Select>

          <div className="relative">
            <button
              onClick={() => setExpOpen(o => !o)}
              className="px-3 py-1.5 rounded-xl text-[12px] font-medium"
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text2)" }}
            >
              Export Report
            </button>
            {expOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 top-9 z-50 rounded-xl overflow-hidden shadow-xl"
                style={{ background: "var(--surface)", border: "1px solid var(--border)", minWidth: 130 }}
              >
                <button onClick={() => { exportCSV(transactions); setExpOpen(false); }}
                  className="w-full px-4 py-2.5 text-xs font-semibold text-left hover:bg-[var(--bg2)]"
                  style={{ color: "var(--text)" }}>Export XLSX (CSV)</button>
                <button onClick={() => { exportJSON(transactions); setExpOpen(false); }}
                  className="w-full px-4 py-2.5 text-xs font-semibold text-left hover:bg-[var(--bg2)]"
                  style={{ color: "var(--text)" }}>Export JSON</button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* KPI row */}
      {role === "admin" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <KpiCard icon={PiggyBank} color="var(--green)"  delay={0}
            title="Savings Rate" value={`${savingsRate.toFixed(1)}%`} sub="of total income saved"
            tooltip="(Income − Expenses) / Income × 100. Aim for 20%+" />
          <KpiCard icon={Award} color="var(--accent)"     delay={0.05}
            title="Top Spend Category" value={top?.category ?? "—"} sub={top ? fmtCurrency(top.total) + " total" : "No data"}
            tooltip="Category with highest total spend across all recorded months." />
          <KpiCard icon={TrendingDown} color="var(--red)" delay={0.1}
            title="Expense Δ vs Prev" value={fmtPct(expenseChange)} sub={`Prev: ${fmtCurrency(prev.expenses ?? 0)}`}
            tooltip="Percentage change in expenses between the last two months." />
          <KpiCard icon={Zap} color="var(--violet)"       delay={0.15}
            title="Net This Month" value={fmtCurrency(last.balance ?? 0)} sub={`Income ${fmtCurrency(last.income ?? 0)}`}
            tooltip="Most recent month's net (income minus expenses)." />
        </div>
      )}

      {/* Main 2-col layout */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="grid grid-cols-1 xl:grid-cols-12 gap-5"
      >

        {/* Left: AI Hero + Chart tabs */}
        <div className="xl:col-span-8 flex flex-col gap-5">

          {/* Predictive AI hero card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="rounded-2xl p-7 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #1366D9 0%, #0D4EA6 60%, #0a3d82 100%)" }}
          >
            <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full opacity-10" style={{ background: "#fff" }} />
            <div className="absolute right-12 bottom-4 w-24 h-24 rounded-full opacity-5" style={{ background: "#fff" }} />

            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={13} color="rgba(255,255,255,0.7)" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                Predictive AI Observations
              </span>
            </div>

            <h2 className="text-xl font-bold text-white leading-tight mb-3 max-w-[460px]">
              Projected portfolio growth is set to exceed targets by 12.4% by Q4.
            </h2>
            <p className="text-[12px] text-white/60 leading-relaxed max-w-[460px] mb-6">
              Based on current recurring revenue and optimized capital allocation, your liquidity position will strengthen significantly.
              Consider rebalancing the &ldquo;Emerging Tech&rdquo; sector to lock in gains.
            </p>

            <div className="flex gap-4 flex-wrap">
              {[
                { label: "Confidence Score", value: "94.2%" },
                { label: "Risk Assessment",  value: "Low" },
                { label: "Action Required",  value: "Monitor" },
              ].map(({ label, value }) => (
                <div key={label}
                  className="px-4 py-2.5 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/50 mb-0.5">{label}</p>
                  <p className="text-[15px] font-bold text-white">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Chart tab panel */}
          <div className="rounded-2xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
              <div className="flex gap-1">
                {CHART_TABS.map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => setTab(key)}
                    className="px-4 py-1.5 rounded-xl text-[12px] font-semibold transition-all"
                    style={{
                      background: tab === key ? "var(--accent)" : "transparent",
                      color: tab === key ? "#fff" : "var(--muted)",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-5 min-h-[280px]">
              {tab === "Trend"     && <BalanceTrendChart data={monthlyData} />}
              {tab === "Monthly"   && <MonthlyBarChart   data={monthlyData} />}
              {tab === "Breakdown" && <SpendingDonutChart />}
            </div>
          </div>

          {/* Hierarchy of Expenses */}
          <div className="rounded-2xl p-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <div className="flex items-center gap-2 mb-5">
              <BarChart2 size={16} style={{ color: "var(--accent)" }} />
              <h3 className="font-semibold text-sm" style={{ color: "var(--text)" }}>Highest Spending Category</h3>
            </div>
            {topCategories.length === 0 ? (
              <p className="text-sm text-center py-8 italic" style={{ color: "var(--muted)" }}>No expense data recorded</p>
            ) : (
              <div className="flex flex-col gap-4">
                {topCategories.map((c, i) => (
                  <CategoryBar key={c.category} rank={i + 1} max={maxExpense} {...c} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Monthly comparison + growth + counsel */}
        <div className="xl:col-span-4 flex flex-col gap-5">

          {/* Monthly Net Flow */}
          <div className="rounded-2xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: "var(--muted)" }}>
                  Monthly Comparison
                </p>
                <h3 className="font-semibold text-[13px]" style={{ color: "var(--text)" }}>Net Flow Analysis</h3>
              </div>
              <TrendingDown size={16} style={{ color: "var(--accent)" }} />
            </div>
            <div className="flex flex-col gap-4">
              {netFlowMonths.map((m) => {
                const net = m.income - m.expenses;
                const pct = m.income > 0 ? (m.income / Math.max(...netFlowMonths.map(x => x.income))) * 100 : 0;
                return (
                  <div key={m.month}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--muted)" }}>{m.month.toUpperCase()} 2024</span>
                      <span className="text-[12px] font-bold" style={{ color: net >= 0 ? "var(--green)" : "var(--red)" }}>
                        {net >= 0 ? "+" : ""}{fmtCurrency(net)}
                      </span>
                    </div>
                    <div className="flex gap-1.5 h-2">
                      <div className="flex-1 rounded-full overflow-hidden" style={{ background: "var(--bg2)" }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-full rounded-full"
                          style={{ background: "var(--accent)" }}
                        />
                      </div>
                      <div className="w-6 rounded-full" style={{ background: "rgba(229,53,53,0.15)" }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Growth milestone */}
            <div className="mt-5 pt-4 rounded-xl p-3" style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}>
              <div className="flex justify-between mb-2">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest" style={{ color: "var(--muted)" }}>Growth Milestone</p>
                  <p className="font-bold text-[15px]" style={{ color: "var(--text)" }}>₹50,00,000</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-right" style={{ color: "var(--muted)" }}>Progress</p>
                  <p className="font-bold text-[15px] text-right" style={{ color: "var(--accent)" }}>
                    {Math.min(Math.round((balance / 5000000) * 100), 100)}%
                  </p>
                </div>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--bg)" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((balance / 5000000) * 100, 100)}%` }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, var(--accent), var(--accent2))" }}
                />
              </div>
            </div>
          </div>

          {/* Strategic Counsel */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] mb-3 px-1" style={{ color: "var(--muted)" }}>
              Strategic Counsel
            </p>
            <div className="flex flex-col gap-3">
              <CounselCard
                icon={Zap} tag="Optimization" tagColor="#1366D9"
                title="Refinance Interest Rates"
                sub="Current rates on your commercial debt are 0.5% above market. Switch providers to save ₹12k/yr."
                action="Analyze Provider" actionLabel="Analyze"
                delay={0.3}
              />
              <CounselCard
                icon={Lightbulb} tag="Tax Efficiency" tagColor="var(--green)"
                title="Capital Gains Harvesting"
                sub="Offset current gains by liquidating underperforming domestic stocks before year-end."
                action="Generate Draft" actionLabel="Generate"
                delay={0.35}
              />
              <CounselCard
                icon={ShieldAlert} tag="Exposure Risk" tagColor="var(--red)"
                title="Over-concentration Alert"
                sub="Your 'SaaS Portfolio' now accounts for 42% of liquid assets. Diversify to reduce volatility."
                action="Diversify Now" actionLabel="Diversify"
                delay={0.4}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Monthly reconciliation table */}
      {role === "admin" && (
        <div className="rounded-2xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
            <h3 className="font-semibold text-sm" style={{ color: "var(--text)" }}>Monthly Reconciliation</h3>
            <span className="text-[11px]" style={{ color: "var(--muted)" }}>Year-to-date ledger</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  {["Month", "Inflow", "Outflow", "Net Delta", "Savings Rate"].map((h) => (
                    <th key={h} className="text-left py-3 px-5 font-semibold uppercase tracking-widest text-[10px]"
                      style={{ color: "var(--muted)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {monthlyData.map((m, i) => {
                  const net  = m.income - m.expenses;
                  const rate = m.income > 0 ? (net / m.income) * 100 : 0;
                  return (
                    <tr key={m.month}
                      style={{ borderBottom: "1px solid var(--border2)" }}
                      className="hover:bg-[var(--bg2)] transition-colors"
                    >
                      <td className="py-4 px-5 font-semibold text-[13px]" style={{ color: "var(--accent)" }}>{m.month}</td>
                      <td className="py-4 px-5 font-semibold" style={{ color: "var(--green)" }}>{fmtCurrency(m.income)}</td>
                      <td className="py-4 px-5 font-semibold" style={{ color: "var(--red)" }}>{fmtCurrency(m.expenses)}</td>
                      <td className="py-4 px-5 font-semibold" style={{ color: net >= 0 ? "var(--green)" : "var(--red)" }}>
                        {net >= 0 ? "+" : ""}{fmtCurrency(net)}
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 max-w-[80px] h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg2)" }}>
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.max(0, Math.min(rate, 100))}%` }}
                              transition={{ duration: 1, delay: i * 0.08 }}
                              className="h-full rounded-full"
                              style={{ background: rate > 20 ? "var(--green)" : rate > 0 ? "var(--accent)" : "var(--red)" }}
                            />
                          </div>
                          <span className="font-semibold" style={{ color: "var(--text2)" }}>{rate.toFixed(0)}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
