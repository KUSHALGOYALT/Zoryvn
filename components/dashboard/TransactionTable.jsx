"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpDown, Pencil, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { Button, Input, Select } from "@/components/ui/Primitives";
import { Modal }   from "@/components/ui/Modal";
import { useFinanceStore }        from "@/lib/store/financeStore";
import { CAT_COLORS, CAT_ICONS, ALL_CATEGORIES } from "@/lib/data/mockData";
import { fmtCurrency, fmtDate }   from "@/lib/utils/format";

const COLS = [
  { key: "date",     label: "Date"        },
  { key: "desc",     label: "Description" },
  { key: "category", label: "Category"    },
  { key: "amount",   label: "Amount"      },
];

function SortIcon({ col, sort }) {
  if (sort.key !== col) return <ArrowUpDown size={11} style={{ opacity: 0.3 }} />;
  return sort.dir === "asc"
    ? <ChevronUp  size={11} style={{ color: "var(--accent)" }} />
    : <ChevronDown size={11} style={{ color: "var(--accent)" }} />;
}

export function TransactionTable({ txs, sort, onSort }) {
  const { role, updateTx, deleteTx } = useFinanceStore();
  const [editing, setEditing] = useState(null);
  const [form, setForm]       = useState({});
  const [delConfirm, setDelConfirm] = useState(null);

  const openEdit = (t) => { setEditing(t.id); setForm({ ...t }); };
  const set      = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const saveEdit = () => { updateTx({ ...form, amount: parseFloat(form.amount) }); setEditing(null); };
  const handleSort = (key) =>
    onSort({ key, dir: sort.key === key && sort.dir === "asc" ? "desc" : "asc" });

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {COLS.map((c) => (
                <th key={c.key}
                  className="text-left py-3 px-4 text-[10px] font-bold uppercase tracking-widest cursor-pointer select-none"
                  style={{ color: "var(--muted)" }}
                  onClick={() => handleSort(c.key)}
                >
                  <div className="flex items-center gap-1.5">
                    {c.label}
                    <SortIcon col={c.key} sort={sort} />
                  </div>
                </th>
              ))}
              <th className="text-left py-3 px-4 text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--muted)" }}>Type</th>
              {role === "admin" && (
                <th className="text-right py-3 px-4 text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--muted)" }}>
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {txs.map((t, i) => {
              const color = CAT_COLORS[t.category] ?? "var(--muted)";

              return (
                <tr key={t.id}
                  style={{ borderBottom: "1px solid var(--border2)", cursor: "default", transition: "background 0.2s" }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface2)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                  >
                    <td className="py-4 px-4 text-[11px] font-semibold" style={{ color: "var(--muted)" }}>
                      {fmtDate(t.date)}
                    </td>
                    <td className="py-4 px-4 max-w-[260px]">
                      <span className="font-semibold text-[13px] truncate block tracking-tight" style={{ color: "var(--text)" }}>{t.desc}</span>
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className="inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-bold"
                        style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}
                      >
                        {t.category}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className="font-bold text-sm"
                        style={{ color: t.type === "income" ? "var(--green)" : "var(--red)" }}
                      >
                        {t.type === "income" ? "+" : "−"}{fmtCurrency(t.amount)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className="inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-bold"
                        style={{
                          background: t.type === "income" ? "rgba(42,157,143,0.1)" : "rgba(231,111,81,0.1)",
                          color:      t.type === "income" ? "var(--green)"          : "var(--red)",
                        }}
                      >
                        {t.type === "income" ? "↑ Income" : "↓ Expense"}
                      </span>
                    </td>
                    {role === "admin" && (
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-1">
                          <Button size="sm" variant="ghost" onClick={() => openEdit(t)}>
                            <Pencil size={11} />
                          </Button>
                          <Button size="sm" variant="danger" onClick={() => setDelConfirm(t.id)}>
                            <Trash2 size={11} />
                          </Button>
                        </div>
                      </td>
                    )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Edit modal */}
      <Modal open={!!editing} title="Edit Transaction" onClose={() => setEditing(null)}>
        <div className="flex flex-col gap-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--muted)" }}>Date</label>
              <Input type="date" value={form.date ?? ""} onChange={(e) => set("date", e.target.value)} />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--muted)" }}>Amount</label>
              <Input type="number" value={form.amount ?? ""} onChange={(e) => set("amount", e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--muted)" }}>Description</label>
            <Input value={form.desc ?? ""} onChange={(e) => set("desc", e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--muted)" }}>Category</label>
              <Select value={form.category ?? "Food"} onChange={(e) => set("category", e.target.value)} className="w-full">
                {ALL_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--muted)" }}>Type</label>
              <Select value={form.type ?? "expense"} onChange={(e) => set("type", e.target.value)} className="w-full">
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </Select>
            </div>
          </div>
          <div className="flex gap-2 mt-1">
            <Button variant="ghost" className="flex-1" onClick={() => setEditing(null)}>Cancel</Button>
            <Button variant="primary" className="flex-1" onClick={saveEdit}>Save Changes</Button>
          </div>
        </div>
      </Modal>

      {/* Delete confirm */}
      <Modal open={!!delConfirm} title="Delete Transaction?" onClose={() => setDelConfirm(null)}>
        <p className="text-sm mb-5" style={{ color: "var(--text2)" }}>
          This action cannot be undone. The transaction will be permanently removed.
        </p>
        <div className="flex gap-2">
          <Button variant="ghost" className="flex-1" onClick={() => setDelConfirm(null)}>Cancel</Button>
          <Button variant="danger" className="flex-1" onClick={() => { deleteTx(delConfirm); setDelConfirm(null); }}>
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
}
