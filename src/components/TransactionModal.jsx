import { useState } from "react";
import { useApp } from "../context/AppContext";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "../data/mockData";

export default function TransactionModal({ tx, onClose }) {
  const { addTransaction, editTransaction } = useApp();
  const isEdit = !!tx;

  const [form, setForm] = useState({
    description: tx?.description || "",
    amount: tx?.amount || "",
    type: tx?.type || "expense",
    category: tx?.category || "Food & Dining",
    date: tx?.date || new Date().toISOString().slice(0, 10),
  });

  const cats = form.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const set = (k, v) => setForm(f => {
    const next = { ...f, [k]: v };
    if (k === "type") next.category = v === "income" ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0];
    return next;
  });

  const handleSubmit = () => {
    if (!form.description.trim() || !form.amount || isNaN(+form.amount)) return;
    const data = { ...form, amount: Math.abs(+form.amount) };
    if (isEdit) editTransaction(tx.id, data);
    else addTransaction(data);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? "Edit Transaction" : "Add Transaction"}</h2>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <div className="form-group" style={{ gridColumn: "1 / -1" }}>
              <label className="form-label">Description</label>
              <input className="form-input" value={form.description} onChange={e => set("description", e.target.value)} placeholder="e.g. Grocery Store" />
            </div>

            <div className="form-group">
              <label className="form-label">Amount ($)</label>
              <input className="form-input" type="number" min="0" step="0.01" value={form.amount} onChange={e => set("amount", e.target.value)} placeholder="0.00" />
            </div>

            <div className="form-group">
              <label className="form-label">Date</label>
              <input className="form-input" type="date" value={form.date} onChange={e => set("date", e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-select" value={form.type} onChange={e => set("type", e.target.value)}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.category} onChange={e => set("category", e.target.value)}>
                {cats.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>{isEdit ? "Save Changes" : "Add Transaction"}</button>
        </div>
      </div>
    </div>
  );
}