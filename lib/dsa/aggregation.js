import { CAT_COLORS } from "@/lib/data/mockData";

// ─── Min-Heap keyed on .total ───────────────────────────────────────────────
class MinHeap {
  constructor() { this.d = []; }

  push(v) { this.d.push(v); this._up(this.d.length - 1); }

  pop() {
    const top  = this.d[0];
    const last = this.d.pop();
    if (this.d.length) { this.d[0] = last; this._down(0); }
    return top;
  }

  size() { return this.d.length; }

  _up(i) {
    for (let p = (i - 1) >> 1; i > 0 && this.d[i].total < this.d[p].total; ) {
      [this.d[i], this.d[p]] = [this.d[p], this.d[i]];
      i = p; p = (i - 1) >> 1;
    }
  }

  _down(i) {
    const n = this.d.length;
    for (;;) {
      let s = i, l = 2 * i + 1, r = l + 1;
      if (l < n && this.d[l].total < this.d[s].total) s = l;
      if (r < n && this.d[r].total < this.d[s].total) s = r;
      if (s === i) break;
      [this.d[i], this.d[s]] = [this.d[s], this.d[i]];
      i = s;
    }
  }
}

// Top-K expense categories using MinHeap — O(n log k)
export function topKCategories(txs, k = 6) {
  // O(n) HashMap reduce
  const freq = new Map();
  for (const t of txs)
    if (t.type === "expense")
      freq.set(t.category, (freq.get(t.category) ?? 0) + t.amount);

  const heap = new MinHeap();
  for (const [category, total] of freq) {
    heap.push({ category, total, color: CAT_COLORS[category] ?? "#718096" });
    if (heap.size() > k) heap.pop();
  }

  const res = [];
  while (heap.size()) res.unshift(heap.pop());
  return res;
}

// O(n) single-pass monthly aggregation
export function buildMonthlyData(txs) {
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const map    = new Map(
    MONTHS.map((_, i) => [`2024-${String(i + 1).padStart(2, "0")}`, { income: 0, expenses: 0 }])
  );

  for (const t of txs) {
    const slot = map.get(t.date.slice(0, 7));
    if (!slot) continue;
    t.type === "income" ? (slot.income += t.amount) : (slot.expenses += t.amount);
  }

  return MONTHS.map((month, i) => {
    const { income, expenses } = map.get(`2024-${String(i + 1).padStart(2, "0")}`);
    return { month, income, expenses, balance: income - expenses };
  });
}
