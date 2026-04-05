"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info } from "lucide-react";
import { fmtCurrency } from "@/lib/utils/format";

export function Tax80CWidget({ compact = false }) {
  const [tip, setTip]  = useState(false);
  const total80C       = 70500;
  const limit          = 150000;
  const progress       = (total80C / limit) * 100;
  const remaining      = limit - total80C;
  const tooltipText    = "Invest up to ₹1.5L in ELSS, PPF, or LIC to reduce your taxable income. Deadline: 31 March annually.";

  if (compact) {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-lg font-bold tracking-tight" style={{ color: "var(--text)" }}>
              {fmtCurrency(total80C)}
            </p>
            <p className="text-[10px] font-medium" style={{ color: "var(--muted)" }}>
              Goal: {fmtCurrency(limit)}
            </p>
          </div>
          <div className="relative">
            <button
              onMouseEnter={() => setTip(true)}
              onMouseLeave={() => setTip(false)}
              className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
            >
              <Info size={13} />
            </button>
            <AnimatePresence>
              {tip && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-0 top-6 z-50 rounded-xl px-3 py-2 text-[10px] w-44 shadow-xl"
                  style={{ background: "var(--text)", color: "var(--bg)", lineHeight: 1.5 }}
                >
                  {tooltipText}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ background: "var(--bg2)" }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ background: "var(--green)" }}
          />
        </div>

        <p className="text-[10px]" style={{ color: "var(--muted)" }}>
          ₹{(remaining / 1000).toFixed(0)}k more to reach the limit.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 p-4 rounded-2xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
          Section 80C Tracker
        </h3>
        <div className="relative">
          <button
            onMouseEnter={() => setTip(true)}
            onMouseLeave={() => setTip(false)}
            className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors p-1"
          >
            <Info size={12} />
          </button>
          <AnimatePresence>
            {tip && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute right-0 top-7 z-50 rounded-xl px-3 py-2 text-[10px] w-48 shadow-xl"
                style={{ background: "var(--text)", color: "var(--bg)", lineHeight: 1.5 }}
              >
                {tooltipText}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div>
        <div className="flex items-end justify-between mb-1.5">
          <p className="text-xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
            {fmtCurrency(total80C)}
          </p>
          <p className="text-[10px] font-medium" style={{ color: "var(--muted)" }}>GOAL: {fmtCurrency(limit)}</p>
        </div>
        <div className="h-2 w-full rounded-full overflow-hidden" style={{ background: "var(--bg2)" }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ background: "var(--green)" }}
          />
        </div>
        <p className="text-[10px] mt-1.5 leading-relaxed" style={{ color: "var(--muted)" }}>
          <span className="font-semibold" style={{ color: "var(--green)" }}>{progress.toFixed(0)}%</span> utilized.{" "}
          {fmtCurrency(remaining)} remaining to invest before 31 March 2025.
        </p>
      </div>
    </div>
  );
}
