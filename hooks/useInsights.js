"use client";
import { useMemo } from "react";
import { topKCategories, buildMonthlyData } from "@/lib/dsa/aggregation";

export function useInsights(txs) {
  const monthlyData   = useMemo(() => buildMonthlyData(txs), [txs]);
  const topCategories = useMemo(() => topKCategories(txs),   [txs]);

  const { income, expenses } = useMemo(
    () =>
      txs.reduce(
        (acc, t) => {
          t.type === "income" ? (acc.income += t.amount) : (acc.expenses += t.amount);
          return acc;
        },
        { income: 0, expenses: 0 }
      ),
    [txs]
  );

  const balance     = income - expenses;
  const savingsRate = income > 0 ? (balance / income) * 100 : 0;

  const last = monthlyData[monthlyData.length - 1] ?? {};
  const prev = monthlyData[monthlyData.length - 2] ?? {};
  const expenseChange =
    prev.expenses > 0
      ? ((last.expenses - prev.expenses) / prev.expenses) * 100
      : 0;

  return { monthlyData, topCategories, income, expenses, balance, savingsRate, expenseChange };
}
