export function exportCSV(transactions) {
  const headers = ["id", "date", "amount", "category", "type", "desc"];
  const rows = transactions.map((t) =>
    headers.map((h) => JSON.stringify(t[h] ?? "")).join(",")
  );
  const csv = [headers.join(","), ...rows].join("\n");
  download(csv, "finflow-transactions.csv", "text/csv");
}

export function exportJSON(transactions) {
  download(JSON.stringify(transactions, null, 2), "finflow-transactions.json", "application/json");
}

function download(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url  = URL.createObjectURL(blob);
  const a    = Object.assign(document.createElement("a"), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
}
