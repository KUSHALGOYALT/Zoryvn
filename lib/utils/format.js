const INR = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});
const INR_COMPACT = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", notation: "compact", maximumFractionDigits: 1,
});

export const fmtCurrency = (n, compact = false) => compact ? INR_COMPACT.format(n) : INR.format(n);

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" });

export const fmtPct = (n) => `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`;

