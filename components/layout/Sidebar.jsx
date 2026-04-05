"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb,
  ChevronLeft, ChevronRight, TrendingUp, Shield, Eye, Info, Settings, HelpCircle,
} from "lucide-react";
import { useFinanceStore } from "@/lib/store/financeStore";

const NAV = [
  {
    href: "/",
    label: "Overview",
    icon: LayoutDashboard,
    info: "Your wealth summary — balance, income, expenses, recent activity and 80C tracker.",
  },
  {
    href: "/transactions",
    label: "Transactions",
    icon: ArrowLeftRight,
    info: "Full ledger of all transactions. Filter, sort, search, export CSV/JSON, and edit entries.",
  },
  {
    href: "/insights",
    label: "Insights",
    icon: Lightbulb,
    info: "AI-generated wealth intelligence — spending patterns, projections, tax efficiency and strategic counsel.",
  },
];

function NavTooltip({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -6 }}
      className="absolute left-full ml-3 z-50 px-3 py-2 rounded-xl text-[11px] font-medium leading-relaxed w-52 shadow-xl pointer-events-none"
      style={{
        background: "var(--text)",
        color: "var(--bg)",
        top: "50%",
        transform: "translateY(-50%)",
      }}
    >
      {text}
      <span
        className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent"
        style={{ borderRightColor: "var(--text)" }}
      />
    </motion.div>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { role, setRole } = useFinanceStore();
  const [tipFor, setTipFor] = useState(null);
  const [activeModal, setActiveModal] = useState(null); // 'Settings' or 'Help Center'

  return (
    <>
      <motion.aside
      animate={{ width: collapsed ? 68 : 220 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex-shrink-0 flex flex-col h-screen py-5 overflow-visible"
      style={{
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 mb-8">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
          style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}
        >
          <TrendingUp size={16} color="#fff" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
            >
              <span className="font-bold text-[15px] tracking-tight leading-none" style={{ color: "var(--text)" }}>
                Zorvyn
              </span>
              <p className="text-[9px] font-semibold mt-0.5 tracking-widest uppercase" style={{ color: "var(--muted)" }}>
                Intelligence Suite
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-0.5 px-2 flex-1">
        {NAV.map(({ href, label, icon: Icon, info }) => {
          const active = pathname === href;
          const showTip = tipFor === href;
          return (
            <div key={href} className="relative">
              <Link href={href}>
                <motion.div
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer relative group"
                  style={{
                    background: active ? "rgba(19,102,217,0.08)" : "transparent",
                    color: active ? "var(--accent)" : "var(--muted)",
                    transition: "background 0.15s, color 0.15s",
                  }}
                >
                  {active && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full"
                      style={{ background: "var(--accent)" }}
                    />
                  )}
                  <Icon size={17} className="flex-shrink-0" />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="text-[13px] font-semibold whitespace-nowrap flex-1"
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Info button — always visible */}
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.button
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setTipFor(tipFor === href ? null : href); }}
                        onMouseEnter={() => setTipFor(href)}
                        onMouseLeave={() => setTipFor(null)}
                        className="flex items-center justify-center w-5 h-5 rounded-full transition-colors hover:bg-[var(--bg2)] flex-shrink-0"
                        style={{ color: active ? "var(--accent)" : "var(--muted)" }}
                        title={`About ${label}`}
                      >
                        <Info size={11} />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>

              {/* Tooltip */}
              <AnimatePresence>
                {showTip && (
                  <NavTooltip text={info} />
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="px-2 flex flex-col gap-1 mb-4">
        {/* Settings & Help */}
        {[
          { icon: Settings, label: "Settings" },
          { icon: HelpCircle, label: "Help Center" },
        ].map(({ icon: Icon, label }) => (
          <button
            key={label}
            onClick={() => setActiveModal(label)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left transition-all hover:bg-[var(--bg2)]"
            style={{ color: "var(--muted)" }}
          >
            <Icon size={16} className="flex-shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="text-[13px] font-medium whitespace-nowrap"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        ))}

        {/* Role/User row */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-3 mt-2 px-3 pt-3"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}
              >
                KD
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[12px] font-semibold truncate" style={{ color: "var(--text)" }}>Kushal</span>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="text-[10px] font-medium outline-none bg-transparent capitalize"
                  style={{ color: "var(--muted)", fontFamily: "inherit" }}
                >
                  <option value="admin">Admin</option>
                  <option value="viewer">Viewer</option>
                </select>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="absolute -right-3 top-16 w-6 h-6 rounded-full flex items-center justify-center shadow-md transition-all hover:scale-110 z-10"
        style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--muted)" }}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </motion.aside>

    {/* Modals */}
    <AnimatePresence>
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="w-full max-w-md rounded-2xl p-6 shadow-2xl relative"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-[var(--muted)] hover:text-[var(--text)] transition-colors">
              <X size={18} />
            </button>
            <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text)" }}>{activeModal}</h2>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
              {activeModal === "Settings" 
                ? "Configure your Zorvyn preferences, manage linked bank accounts, configure API keys, and update notification rules." 
                : "Need help? Browse our documentation, read our API guides, or contact Zorvyn enterprise support."}
            </p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setActiveModal(null)} className="px-5 py-2.5 rounded-xl font-semibold text-[13px] bg-[var(--bg2)] text-[var(--text)] hover:opacity-80 transition-opacity">
                Close
              </button>
              <button onClick={() => setActiveModal(null)} className="px-5 py-2.5 rounded-xl font-semibold text-[13px] text-white transition-opacity hover:opacity-90" style={{ background: "var(--accent)" }}>
                {activeModal === "Settings" ? "Save Changes" : "Contact Support"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    </>
  );
}
