"use client";
import { useState } from "react";
import { TrendingUp, TrendingDown, Wallet, Plus, ShieldCheck, Layers, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useFinanceStore }    from "@/lib/store/financeStore";
import { useInsights }        from "@/hooks/useInsights";
import { StatCard }           from "@/components/dashboard/StatCard";
import { BalanceTrendChart }  from "@/components/charts/BalanceTrendChart";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { AddTransactionForm } from "@/components/dashboard/AddTransactionForm";
import { Tax80CWidget }       from "@/components/dashboard/Tax80CWidget";

const TOOLTIPS = {
  balance:  "Your total liquid balance across all linked accounts.",
  income:   "All income sources this month — salary, freelance, and investment returns.",
  expenses: "Total outflows this month. Spike driven by Gold & Shopping categories.",
};

function WelcomeBanner() {
  const hour = new Date().getHours();
  let greeting = "Namaste";
  if (hour < 12) greeting = "Suprabhat (सुप्रभात)";
  else if (hour < 17) greeting = "Namaste (नमस्ते)";
  else greeting = "Shubh Sandhya (शुभ संध्या)";

  return (
    <div>
      <p className="text-sm font-medium mb-0.5" style={{ color: "var(--text2)" }}>
        {greeting}, Kushal 🙏
      </p>
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
        Your Wealth Summary
      </h1>
    </div>
  );
}

function SavingsWidget() {
  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--accent)" }}>
        Zorvyn Wealth
      </p>
      <p className="text-[11px] mb-4" style={{ color: "var(--muted)" }}>Section 80C Investment Tracker</p>
      <Tax80CWidget compact />
    </div>
  );
}

function UpgradeCard() {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3 mt-4"
      style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)" }}
    >
      <p className="font-bold text-white text-[15px]">Upgrade to Bharat Elite</p>
      <p className="text-[12px] leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
        Unlock curated investment strategies and heritage wealth management.
      </p>
      <button
        className="w-full py-2.5 rounded-xl text-[12px] font-semibold text-white transition-all hover:opacity-90"
        style={{ background: "var(--accent)" }}
      >
        Learn More
      </button>
    </div>
  );
}

export default function OverviewPage() {
  const { transactions, role } = useFinanceStore();
  const { monthlyData, income, expenses, balance } = useInsights(transactions);
  const [addOpen, setAddOpen]  = useState(false);
  const [expTip, setExpTip]    = useState(false);
  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="flex flex-col gap-6 p-8 pb-16 max-w-[1600px] mx-auto" style={{ background: "var(--bg)" }}>

      {/* Header row */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <WelcomeBanner />
        {role === "admin" && (
          <button
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white shadow-sm hover:shadow-md hover:opacity-90 transition-all"
            style={{ background: "var(--accent)" }}
          >
            <Plus size={16} /> Add Funds
          </button>
        )}
      </div>

      {/* Main row */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="grid grid-cols-1 xl:grid-cols-12 gap-5"
      >

        {/* Left column — stats */}
        <div className="xl:col-span-8 flex flex-col gap-5">

          {/* Hero balance + income + savings row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

            {/* Big balance card */}
            <div className="md:col-span-5">
              <StatCard
                label="Available Balance"
                value={balance}
                change={2.4}
                icon={Wallet}
                color="var(--accent)"
                tooltip={TOOLTIPS.balance}
                variant="hero"
              />
            </div>

            {/* Income + Expenses stack */}
            <div className="md:col-span-4 flex flex-col gap-3">
              <StatCard
                label="Monthly Income"
                value={874500}
                change={4.2}
                icon={TrendingUp}
                color="var(--green)"
                tooltip={TOOLTIPS.income}
              />
              <div
                className="rounded-2xl p-4 relative"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-xl flex" style={{ background: "rgba(229,53,53,0.08)" }}>
                    <TrendingDown size={16} className="m-auto" style={{ color: "var(--red)" }} />
                  </div>
                  <div className="flex-1 flex items-center gap-1.5 relative">
                    <p className="text-[11px] font-semibold" style={{ color: "var(--muted)" }}>Monthly Expenses</p>
                    <button
                      onMouseEnter={() => setExpTip(true)}
                      onMouseLeave={() => setExpTip(false)}
                      className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                    >
                      <Info size={11} />
                    </button>
                    <AnimatePresence>
                      {expTip && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="absolute left-0 bottom-full mb-2 z-50 rounded-xl px-3 py-2 text-[10px] w-48 shadow-xl"
                          style={{ background: "var(--text)", color: "var(--bg)", lineHeight: 1.5 }}
                        >
                          {TOOLTIPS.expenses}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full uppercase" style={{ background: "rgba(229,53,53,0.1)", color: "var(--red)" }}>
                    ATTENTION
                  </span>
                </div>
                <p className="text-2xl font-bold tracking-tight" style={{ color: "var(--text)" }}>₹1,90,000</p>
              </div>
            </div>

            {/* Savings / 80C */}
            <div className="md:col-span-3">
              <SavingsWidget />
            </div>
          </div>

          {/* Chart */}
          <BalanceTrendChart data={monthlyData} />
        </div>

        {/* Right column */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          <RecentTransactions txs={sorted} />
          <UpgradeCard />
        </div>
      </motion.div>

      <AddTransactionForm open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}
