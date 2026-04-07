import { useState } from "react";
import { useApp } from "../context/AppContext";
import { categoryColors } from "../data/mockData";
import TransactionFilters from "./TransactionFilters";
import TransactionModal from "./TransactionModal";

const PER_PAGE = 10;

function fmt(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}

function exportCSV(transactions) {
  const header = "Date,Description,Category,Type,Amount";
  const rows = transactions.map(t => `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`);
  const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = "transactions.csv"; a.click();
}

export default function TransactionsTable() {
  const { transactions, role, deleteTransaction } = useApp();
  const isAdmin = role === "admin";

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);
  const [editTx, setEditTx] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  let filtered = transactions.filter(t => {
    const q = search.toLowerCase();
    const matchSearch = !q || t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
    const matchType = !filterType || t.type === filterType;
    const matchCat = !filterCategory || t.category === filterCategory;
    return matchSearch && matchType && matchCat;
  });

  filtered.sort((a, b) => {
    let va = sortBy === "date" ? new Date(a.date) : a.amount;
    let vb = sortBy === "date" ? new Date(b.date) : b.amount;
    return sortDir === "asc" ? va - vb : vb - va;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleSort = (col) => {
    if (sortBy === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortBy(col); setSortDir("desc"); }
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div>
          <h2 style={{ fontSize: 16, fontWeight: 700 }}>Transactions</h2>
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
            {filtered.length} transaction{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="export-btn" onClick={() => exportCSV(filtered)}>
            ⬇ Export CSV
          </button>
          {isAdmin && (
            <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
              + Add
            </button>
          )}
        </div>
      </div>

      <TransactionFilters
        search={search} setSearch={setSearch}
        filterType={filterType} setFilterType={v => { setFilterType(v); setPage(1); }}
        filterCategory={filterCategory} setFilterCategory={v => { setFilterCategory(v); setPage(1); }}
        sortBy={sortBy} setSortBy={setSortBy}
        sortDir={sortDir} setSortDir={setSortDir}
      />

      <div className="table-wrapper">
        {paged.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No transactions found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th className={sortBy === "date" ? "sorted" : ""} onClick={() => handleSort("date")}>
                  Date <span className="sort-icon">{sortBy === "date" ? (sortDir === "asc" ? "↑" : "↓") : "↕"}</span>
                </th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th className={sortBy === "amount" ? "sorted" : ""} onClick={() => handleSort("amount")}>
                  Amount <span className="sort-icon">{sortBy === "amount" ? (sortDir === "asc" ? "↑" : "↓") : "↕"}</span>
                </th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {paged.map(tx => (
                <tr key={tx.id}>
                  <td style={{ color: "var(--text-secondary)", fontSize: 12 }}>{tx.date}</td>
                  <td style={{ fontWeight: 500 }}>{tx.description}</td>
                  <td>
                    <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span className="category-dot" style={{ background: categoryColors[tx.category] || "#94a3b8" }} />
                      <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{tx.category}</span>
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${tx.type}`}>
                      {tx.type === "income" ? "↑" : "↓"} {tx.type}
                    </span>
                  </td>
                  <td className={`amount-cell amount-${tx.type}`}>
                    {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                  </td>
                  {isAdmin && (
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button className="btn-icon" title="Edit" onClick={() => setEditTx(tx)}>✏️</button>
                        <button className="btn-icon" title="Delete" onClick={() => setConfirmDelete(tx.id)}>🗑️</button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button className="page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button key={p} className={`page-btn ${p === page ? "active" : ""}`} onClick={() => setPage(p)}>{p}</button>
          ))}
          <button className="page-btn" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>›</button>
        </div>
      )}

      {(showAdd || editTx) && (
        <TransactionModal tx={editTx} onClose={() => { setShowAdd(false); setEditTx(null); }} />
      )}

      {confirmDelete && (
        <div className="modal-backdrop" onClick={() => setConfirmDelete(null)}>
          <div className="modal" style={{ maxWidth: 360 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Delete Transaction?</h2>
              <button className="btn-icon" onClick={() => setConfirmDelete(null)}>✕</button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: 14, color: "var(--text-secondary)" }}>This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => { deleteTransaction(confirmDelete); setConfirmDelete(null); }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}