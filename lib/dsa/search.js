// ─── Trie Node ─────────────────────────────────────────────────────────────────
class TrieNode {
  constructor() {
    this.children = new Map();
    this.ids      = new Set();
  }
}

// Inserts every suffix of each token → supports O(m) substring search
export class SearchTrie {
  constructor() { this.root = new TrieNode(); }

  build(txs) {
    this.root = new TrieNode();
    for (const t of txs)
      for (const token of [t.desc, t.category, String(t.amount)])
        for (let i = 0; i < token.length; i++)
          this._insert(token.slice(i).toLowerCase(), t.id);
  }

  _insert(word, id) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch);
      node.ids.add(id);
    }
  }

  // O(m) lookup where m = query length
  search(prefix) {
    if (!prefix) return new Set();
    let node = this.root;
    for (const ch of prefix.toLowerCase()) {
      if (!node.children.has(ch)) return new Set();
      node = node.children.get(ch);
    }
    return node.ids;
  }
}

// ─── Binary Search: lower-bound on sorted-by-date array ───────────────────────
// O(log n) — returns first index where tx.date >= target
export function lowerBound(txs, date) {
  let lo = 0, hi = txs.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    txs[mid].date < date ? (lo = mid + 1) : (hi = mid);
  }
  return lo;
}
