// Lomuto partition — O(n) in-place
function partition(arr, lo, hi, cmp) {
  const pivot = arr[hi];
  let i = lo - 1;
  for (let j = lo; j < hi; j++) {
    if (cmp(arr[j], pivot) <= 0) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }
  }
  [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
  return i + 1;
}

// Iterative QuickSort — avoids call-stack overflow, O(n log n) avg
export function quickSort(arr, cmp) {
  const a     = [...arr];
  const stack = [[0, a.length - 1]];
  while (stack.length) {
    const [lo, hi] = stack.pop();
    if (lo >= hi) continue;
    const p = partition(a, lo, hi, cmp);
    stack.push([lo, p - 1], [p + 1, hi]);
  }
  return a;
}

const CMP = {
  date:     (a, b) => a.date.localeCompare(b.date),
  amount:   (a, b) => a.amount - b.amount,
  category: (a, b) => a.category.localeCompare(b.category),
  desc:     (a, b) => a.desc.localeCompare(b.desc),
};

export const sortTransactions = (txs, { key, dir }) =>
  quickSort(txs, dir === "asc" ? CMP[key] : (a, b) => -CMP[key](a, b));
