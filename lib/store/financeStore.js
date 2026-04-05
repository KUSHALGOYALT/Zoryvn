import { create } from "zustand";
import { persist } from "zustand/middleware";
import { TRANSACTIONS } from "@/lib/data/mockData";

export const useFinanceStore = create(
  persist(
    (set) => ({
      transactions: TRANSACTIONS,
      role:   "admin",
      filter: { search: "", category: "all", type: "all", period: "all" },
      sort:   { key: "date", dir: "desc" },
      theme:  "light",  // "light" | "dark"

      setRole:   (role)  => set({ role }),
      setFilter: (patch) => set((s) => ({ filter: { ...s.filter, ...patch } })),
      setSort:   (sort)  => set({ sort }),
      toggleTheme: () =>
        set((s) => {
          const next = s.theme === "light" ? "dark" : "light";
          if (typeof document !== "undefined")
            document.documentElement.classList.toggle("dark", next === "dark");
          return { theme: next };
        }),

      addTx:    (t)  => set((s) => ({ transactions: [...s.transactions, { ...t, id: Date.now() }] })),
      updateTx: (t)  => set((s) => ({ transactions: s.transactions.map((x) => (x.id === t.id ? t : x)) })),
      deleteTx: (id) => set((s) => ({ transactions: s.transactions.filter((t) => t.id !== id) })),
    }),
    {
      name: "finflow-store",
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        theme: s.theme,
      }),
    }
  )
);
