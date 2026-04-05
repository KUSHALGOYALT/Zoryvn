"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Sun, Moon, Bell, Search, Download, Shield, Eye } from "lucide-react";
import { useFinanceStore } from "@/lib/store/financeStore";
import { exportCSV, exportJSON } from "@/lib/utils/export";
import { useState } from "react";

const TITLES = {
  "/":             "Bharat Financial",
  "/transactions": "Bharat Financial",
  "/insights":     "Bharat Financial",
};

export function Topbar() {
  const pathname = usePathname();
  const { role, theme, toggleTheme, transactions } = useFinanceStore();
  const [exportOpen, setExportOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between px-6 py-3 flex-shrink-0 gap-4"
      style={{ borderBottom: "1px solid var(--border)", background: "var(--surface)" }}
    >
      {/* Brand label */}
      <span className="font-bold text-[15px] tracking-tight flex-shrink-0" style={{ color: "var(--accent)" }}>
        {TITLES[pathname] ?? "Bharat Financial"}
      </span>

      {/* Search bar */}
      <div className="flex-1 max-w-sm relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted)" }} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search insights..."
          className="w-full pl-9 pr-4 py-2 text-[13px] rounded-xl outline-none transition-all"
          style={{
            background: "var(--bg2)",
            border: "1px solid var(--border)",
            color: "var(--text)",
            fontFamily: "inherit",
          }}
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Admin / Viewer toggle */}
        <div
          className="flex items-center gap-0.5 p-1 rounded-xl"
          style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
        >
          {["admin", "viewer"].map((r) => (
            <button
              key={r}
              onClick={() => useFinanceStore.getState().setRole(r)}
              className="px-3 py-1 rounded-lg text-[12px] font-semibold capitalize transition-all"
              style={{
                background: role === r ? "var(--accent)" : "transparent",
                color: role === r ? "#fff" : "var(--muted)",
              }}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        {/* Export dropdown */}
        <div className="relative">
          <button
            onClick={() => setExportOpen((o) => !o)}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-105"
            style={{ background: "var(--bg2)", border: "1px solid var(--border)", color: "var(--muted)" }}
          >
            <Download size={14} />
          </button>
          {exportOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 top-11 z-50 rounded-xl overflow-hidden shadow-xl"
              style={{ background: "var(--surface)", border: "1px solid var(--border)", minWidth: 120 }}
            >
              <button
                onClick={() => { exportCSV(transactions); setExportOpen(false); }}
                className="w-full px-4 py-2.5 text-xs font-semibold text-left transition-colors hover:bg-[var(--bg2)]"
                style={{ color: "var(--text)" }}
              >Export CSV</button>
              <button
                onClick={() => { exportJSON(transactions); setExportOpen(false); }}
                className="w-full px-4 py-2.5 text-xs font-semibold text-left transition-colors hover:bg-[var(--bg2)]"
                style={{ color: "var(--text)" }}
              >Export JSON</button>
            </motion.div>
          )}
        </div>

        {/* Bell */}
        <button
          className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
          style={{ background: "var(--bg2)", border: "1px solid var(--border)", color: "var(--muted)" }}
        >
          <Bell size={14} />
          <span
            className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--red)", animation: "pulse-dot 2s ease infinite" }}
          />
        </button>

        {/* Dark mode toggle */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
          style={{ background: "var(--bg2)", border: "1px solid var(--border)", color: "var(--muted)" }}
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white shadow-sm"
          style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}
        >
          KD
        </div>
      </div>
    </motion.header>
  );
}
