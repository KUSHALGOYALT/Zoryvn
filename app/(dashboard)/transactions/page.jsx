"use client";
import { useState } from "react";
import { Search, Plus, X, Download, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useFinanceStore }    from "@/lib/store/financeStore";
import { useFilteredTxs }    from "@/hooks/useFilteredTxs";
import { TransactionTable }  from "@/components/dashboard/TransactionTable";
import { AddTransactionForm } from "@/components/dashboard/AddTransactionForm";
import { Input, Select, Button } from "@/components/ui/Primitives";
import { ALL_CATEGORIES }    from "@/lib/data/mockData";
import { exportCSV, exportJSON } from "@/lib/utils/export";
import { fmtCurrency }        from "@/lib/utils/format";

function FilterChip({ label, onRemove }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-semibold"
      style={{ background: "rgba(19,102,217,0.08)", color: "var(--accent)", border: "1px solid rgba(19,102,217,0.15)" }}
    >
      {label}
      <button onClick={onRemove}><X size={10} /></button>
    </span>
  );
}

function StatBadge({ label, value, color }) {
  return (
    <div
      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <span style={{ color: "var(--muted)", fontSize: 11 }}>{label}</span>
      <span style={{ color }}>{value}</span>
    </div>
  );
}

export default function TransactionsPage() {
  const { transactions, role, filter, setFilter, sort, setSort } = useFinanceStore();
  const filtered = useFilteredTxs(transactions, filter, sort);
  const [addOpen, setAddOpen] = useState(false);
  const [expOpen, setExpOpen] = useState(false);

  const hasFilters  = filter.search || filter.category !== "all" || filter.type !== "all";
  const totalIn     = filtered.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalOut    = filtered.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalVol    = totalIn + totalOut;

  return (
    <div className="flex flex-col gap-5 p-8 pb-16 max-w-[1600px] mx-auto" style={{ background: "var(--bg)" }}>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4 flex-wrap"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--text)" }}>Transaction Log</h1>
          <p className="text-[13px] mt-1" style={{ color: "var(--muted)" }}>
            Review and manage all your financial flows across the portfolio.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {role === "admin" && (
            <>
              <div
                className="px-4 py-2 rounded-xl text-[11px] font-semibold uppercase tracking-wide"
                style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--muted)" }}
              >
                TOTAL VOLUME
              </div>
              <span className="text-xl font-bold" style={{ color: "var(--text)" }}>{fmtCurrency(totalVol)}</span>
            </>
          )}
          {role === "admin" && (
            <button
              onClick={() => setAddOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-white hover:opacity-90 transition-all"
              style={{ background: "var(--accent)" }}
            >
              <Plus size={14} /> Add Transaction
            </button>
          )}
        </div>
      </motion.div>

      {/* Smart Insight Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl p-4 flex items-start gap-3 relative overflow-hidden group"
        style={{ background: "linear-gradient(135deg, rgba(19,102,217,0.1) 0%, rgba(13,78,166,0.05) 100%)", border: "1px solid rgba(19,102,217,0.2)" }}
      >
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--accent)" }}>
          <Sparkles size={14} color="#fff" />
        </div>
        <div>
          <p className="text-[13px] font-semibold" style={{ color: "var(--text)" }}>AI Insight</p>
          <p className="text-[12px] leading-relaxed mt-0.5" style={{ color: "var(--text2)" }}>
            We noticed <span className="font-semibold text-[var(--accent)]">3 unusually high transactions</span> in your Entertainment category this week. This is 24% above your historical average.
          </p>
        </div>
      </motion.div>

      {/* Toolbar */}
      <div
        className="rounded-2xl p-5 flex flex-col gap-4"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
      >
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[220px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted)" }} />
            <Input
              placeholder="Search by beneficiary, description, or amount…"
              value={filter.search}
              onChange={(e) => setFilter({ search: e.target.value })}
              className="pl-9"
            />
          </div>

          {/* Sort */}
          <Select
            value={sort.dir === "desc" ? "recent" : "oldest"}
            onChange={(e) => setSort({ key: "date", dir: e.target.value === "recent" ? "desc" : "asc" })}
          >
            <option value="recent">Sort: Recent</option>
            <option value="oldest">Sort: Oldest</option>
          </Select>

          {/* Category filter */}
          <Select value={filter.category} onChange={(e) => setFilter({ category: e.target.value })}>
            <option value="all">All Categories</option>
            {ALL_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>

          {/* Type filter */}
          <Select value={filter.type} onChange={(e) => setFilter({ type: e.target.value })}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Select>

          {/* Time Filter */}
          <Select value={filter.period || "all"} onChange={(e) => setFilter({ period: e.target.value })}>
            <option value="all">All Time</option>
            <option value="year">This Year</option>
            <option value="month">This Month</option>
            <option value="week">This Week</option>
            <option value="day">Today</option>
          </Select>

          {/* Export */}
          <div className="relative">
            <Button variant="ghost" size="sm" onClick={() => setExpOpen((o) => !o)}>
              <Download size={12} /> Export
            </Button>
            {expOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 top-9 z-50 rounded-xl overflow-hidden shadow-xl"
                style={{ background: "var(--surface)", border: "1px solid var(--border)", minWidth: 130 }}
              >
                <button onClick={() => { exportCSV(filtered); setExpOpen(false); }}
                  className="w-full px-4 py-2.5 text-xs font-semibold text-left hover:bg-[var(--bg2)]"
                  style={{ color: "var(--text)" }}>Export CSV</button>
                <button onClick={() => { exportJSON(filtered); setExpOpen(false); }}
                  className="w-full px-4 py-2.5 text-xs font-semibold text-left hover:bg-[var(--bg2)]"
                  style={{ color: "var(--text)" }}>Export JSON</button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Active filter chips */}
        {hasFilters && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap items-center gap-2">
            <span className="text-[11px]" style={{ color: "var(--muted)" }}>Active filters:</span>
            {filter.search && <FilterChip label={`"${filter.search}"`} onRemove={() => setFilter({ search: "" })} />}
            {filter.category !== "all" && <FilterChip label={filter.category} onRemove={() => setFilter({ category: "all" })} />}
            {filter.type !== "all" && <FilterChip label={filter.type} onRemove={() => setFilter({ type: "all" })} />}
            {filter.period && filter.period !== "all" && <FilterChip label={filter.period} onRemove={() => setFilter({ period: "all" })} />}
            <button onClick={() => setFilter({ search: "", category: "all", type: "all", period: "all" })}
              className="text-[11px] font-semibold hover:underline" style={{ color: "var(--red)" }}>
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>

      {/* Summary strip */}
      {filtered.length > 0 && (
        <div className="flex gap-3 flex-wrap">
          <StatBadge label="Showing" value={`${filtered.length} transactions`} color="var(--accent)" />
          <StatBadge label="Total in" value={`+${fmtCurrency(totalIn)}`} color="var(--green)" />
          <StatBadge label="Total out" value={`-${fmtCurrency(totalOut)}`} color="var(--red)" />
        </div>
      )}

      {/* Table */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
      >
        <TransactionTable txs={filtered} sort={sort} onSort={setSort} />
      </div>

      <AddTransactionForm open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}
