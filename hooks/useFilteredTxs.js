"use client";
import { useMemo, useRef, useEffect } from "react";
import { SearchTrie }        from "@/lib/dsa/search";
import { sortTransactions }  from "@/lib/dsa/sort";

export function useFilteredTxs(txs, filter, sort) {
  const trie = useRef(new SearchTrie());

  // Rebuild trie only when transactions array identity changes — O(n·L)
  useEffect(() => { trie.current.build(txs); }, [txs]);

  return useMemo(() => {
    let res = [...txs];

    if (filter.search)
      res = res.filter((t) => trie.current.search(filter.search).has(t.id));

    if (filter.category !== "all")
      res = res.filter((t) => t.category === filter.category);

    if (filter.type !== "all")
      res = res.filter((t) => t.type === filter.type);

    if (filter.period && filter.period !== "all") {
      const now = new Date();
      res = res.filter((t) => {
        const txDate = new Date(t.date);
        const diffDays = (now - txDate) / (1000 * 60 * 60 * 24);
        if (filter.period === "day") return diffDays <= 1;
        if (filter.period === "week") return diffDays <= 7;
        if (filter.period === "month") return diffDays <= 30;
        if (filter.period === "year") return diffDays <= 365;
        return true;
      });
    }

    return sortTransactions(res, sort); // QuickSort O(n log n)
  }, [txs, filter, sort]);
}
