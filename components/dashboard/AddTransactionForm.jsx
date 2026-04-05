"use client";
import { useState } from "react";
import { Modal }   from "@/components/ui/Modal";
import { Button, Input, Select } from "@/components/ui/Primitives";
import { useFinanceStore } from "@/lib/store/financeStore";
import { ALL_CATEGORIES }  from "@/lib/data/mockData";

const EMPTY = { date: "", amount: "", category: "Food", type: "expense", desc: "" };

export function AddTransactionForm({ open, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const { addTx } = useFinanceStore();

  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setError(""); };

  const submit = () => {
    if (!form.date)   return setError("Please select a date.");
    if (!form.amount || isNaN(+form.amount) || +form.amount <= 0)
      return setError("Enter a valid positive amount.");
    if (!form.desc.trim()) return setError("Description is required.");
    addTx({ ...form, amount: parseFloat(form.amount) });
    setForm(EMPTY);
    onClose();
  };

  return (
    <Modal open={open} title="Add Transaction" onClose={onClose}>
      <div className="flex flex-col gap-3.5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--muted)" }}>Date</label>
            <Input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--muted)" }}>Amount (₹)</label>
            <Input type="number" min="0" step="0.01" placeholder="0.00"
              value={form.amount} onChange={(e) => set("amount", e.target.value)} />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--muted)" }}>Description</label>
          <Input placeholder="What was this for?" value={form.desc}
            onChange={(e) => set("desc", e.target.value)} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--muted)" }}>Category</label>
            <Select value={form.category} onChange={(e) => set("category", e.target.value)} className="w-full">
              {ALL_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--muted)" }}>Type</label>
            <Select value={form.type} onChange={(e) => set("type", e.target.value)} className="w-full">
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </Select>
          </div>
        </div>

        {error && (
          <p className="text-xs font-semibold px-3 py-2 rounded-xl"
            style={{ background: "rgba(231,111,81,0.1)", color: "var(--red)", border: "1px solid rgba(231,111,81,0.2)" }}>
            ⚠️ {error}
          </p>
        )}

        <div className="flex gap-2 mt-1">
          <Button variant="ghost" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button variant="primary" className="flex-1" onClick={submit}>Add Transaction</Button>
        </div>
      </div>
    </Modal>
  );
}
