import { CATEGORIES } from "../data/mockData";

export default function TransactionFilters({ search, setSearch, filterType, setFilterType, filterCategory, setFilterCategory, sortBy, setSortBy, sortDir, setSortDir }) {
  return (
    <div className="filters-bar">
      <div className="search-wrapper" style={{ flex: "1 1 200px" }}>
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="form-input search-input"
          placeholder="Search transactions…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <select className="filter-select" value={filterType} onChange={e => setFilterType(e.target.value)}>
        <option value="">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select className="filter-select" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
        <option value="">All Categories</option>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>

      <select className="filter-select" value={`${sortBy}-${sortDir}`} onChange={e => {
        const [by, dir] = e.target.value.split("-");
        setSortBy(by); setSortDir(dir);
      }}>
        <option value="date-desc">Newest First</option>
        <option value="date-asc">Oldest First</option>
        <option value="amount-desc">Highest Amount</option>
        <option value="amount-asc">Lowest Amount</option>
      </select>
    </div>
  );
}