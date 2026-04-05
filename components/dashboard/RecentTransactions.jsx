"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { fmtCurrency, fmtDate } from "@/lib/utils/format";
import { CAT_COLORS, CAT_ICONS } from "@/lib/data/mockData";

export function RecentTransactions({ txs }) {
  const recent = txs.slice(0, 5);

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
        <div>
          <h3 className="font-semibold text-sm" style={{ color: "var(--text)" }}>Recent Activity</h3>
        </div>
        <Link href="/transactions">
          <span className="text-[12px] font-semibold text-[var(--accent)] hover:underline">
            View All
          </span>
        </Link>
      </div>

      {recent.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 gap-2">
          <p className="text-2xl">💸</p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>No transactions yet</p>
        </div>
      ) : (
        <div className="flex flex-col divide-y" style={{ borderColor: "var(--border2)" }}>
          {recent.map((t, i) => {
            const color   = CAT_COLORS[t.category] ?? "#9CA3AF";
            const emoji   = CAT_ICONS[t.category] ?? "💳";
            const daysAgo = (() => {
              const diff = Math.round((Date.now() - new Date(t.date)) / 86400000);
              if (diff === 0) return "Today";
              if (diff === 1) return "Yesterday";
              return `${diff} days ago`;
            })();

            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between px-5 py-3.5 hover:bg-[var(--bg2)] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold truncate" style={{ color: "var(--text)" }}>{t.desc}</p>
                    <p className="text-[10px] font-medium uppercase tracking-wide" style={{ color: "var(--muted)" }}>
                      {t.category} • {daysAgo}
                    </p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <p
                    className="text-[13px] font-semibold"
                    style={{ color: t.type === "income" ? "var(--green)" : "var(--red)" }}
                  >
                    {t.type === "income" ? "+" : "-"}{fmtCurrency(t.amount)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
