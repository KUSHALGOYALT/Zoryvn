"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, TrendingDown, Info } from "lucide-react";
import { fmtCurrency } from "@/lib/utils/format";

function useCounter(target, duration = 900) {
  const ref  = useRef(null);
  const prev = useRef(0);
  useEffect(() => {
    const start = prev.current, delta = target - start, t0 = performance.now();
    const ease  = (x) => 1 - Math.pow(1 - x, 3);
    const tick  = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      if (ref.current) ref.current.textContent = fmtCurrency(start + delta * ease(p), true);
      if (p < 1) requestAnimationFrame(tick);
      else prev.current = target;
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return ref;
}

export function StatCard({ label, value, change, icon: Icon, color, tooltip, delay = 0, variant = "default" }) {
  const numRef      = useCounter(value, 800);
  const up          = change >= 0;
  const [tip, setTip] = useState(false);

  // Large hero card variant
  if (variant === "hero") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl overflow-hidden p-7 flex flex-col justify-between min-h-[180px]"
        style={{ background: "linear-gradient(135deg, #1366D9 0%, #0D4EA6 100%)" }}
      >
        {/* Decorative circle */}
        <div
          className="absolute -right-6 -top-6 w-36 h-36 rounded-full opacity-10"
          style={{ background: "#fff" }}
        />
        <div
          className="absolute right-8 bottom-6 w-20 h-20 rounded-full opacity-5"
          style={{ background: "#fff" }}
        />

        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60 mb-3">{label}</p>
          <p ref={numRef} className="text-4xl font-bold text-white tracking-tight">₹0</p>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div
            className="px-3 py-1.5 rounded-xl text-[11px] font-semibold text-white/80"
            style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.15)" }}
          >
            VIRTUAL ACCOUNT • • • • 8829
          </div>
          <div
            className={`flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-lg ${up ? "text-green-300" : "text-red-300"}`}
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {up ? "+" : ""}{Math.abs(change).toFixed(1)}% vs last month
          </div>
        </div>
      </motion.div>
    );
  }

  // Default compact card
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl p-5 cursor-default relative overflow-hidden hover:shadow-md transition-all"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-center gap-3 mb-3">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
          style={{ background: `${color}15` }}
        >
          <Icon size={18} style={{ color }} />
        </motion.div>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-semibold text-[var(--muted)] truncate">{label}</p>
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
            <AnimatePresence>
              {tip && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-0 top-6 z-50 rounded-xl px-3 py-2 text-[11px] w-52 shadow-xl"
                  style={{ background: "var(--text)", color: "var(--bg)", lineHeight: 1.6 }}
                >
                  {tooltip}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      <p ref={numRef} className="font-bold text-2xl tracking-tight text-[var(--text)] leading-none mb-2">₹0</p>

      <div
        className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-lg ${up ? "text-[var(--green)]" : "text-[var(--red)]"}`}
        style={{ background: up ? "rgba(27,140,90,0.08)" : "rgba(229,53,53,0.08)" }}
      >
        {up ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
        {up ? "+" : ""}{Math.abs(change).toFixed(1)}% vs last month
      </div>
    </motion.div>
  );
}
