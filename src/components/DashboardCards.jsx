import { useApp } from "../context/AppContext";

function fmt(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}

function StatCard({ label, value, icon, color, bgColor, change, changeDir }) {
  return (
    <div className="stat-card">
      <div className="stat-card-accent" style={{ background: color }} />
      <div className="stat-card-icon" style={{ background: bgColor, color }}>
        {icon}
      </div>
      <div className="stat-card-label">{label}</div>
      <div className="stat-card-value" style={{ color }}>{value}</div>
      {change && (
        <div className={`stat-card-change ${changeDir}`}>
          {changeDir === "up" ? "↑" : "↓"} {change}
        </div>
      )}
    </div>
  );
}

export default function DashboardCards() {
  const { totalBalance, totalIncome, totalExpenses } = useApp();
  const savingsRate = totalIncome > 0 ? ((totalBalance / totalIncome) * 100).toFixed(1) : 0;

  return (
    <div className="stat-cards">
      <StatCard
        label="Total Balance"
        value={fmt(totalBalance)}
        icon="💰"
        color="var(--accent-blue)"
        bgColor="var(--accent-blue-light)"
        change={`${savingsRate}% savings rate`}
        changeDir="up"
      />
      <StatCard
        label="Total Income"
        value={fmt(totalIncome)}
        icon="📈"
        color="var(--accent-green)"
        bgColor="var(--accent-green-light)"
        change="Across all sources"
        changeDir="up"
      />
      <StatCard
        label="Total Expenses"
        value={fmt(totalExpenses)}
        icon="📉"
        color="var(--accent-red)"
        bgColor="var(--accent-red-light)"
        change={`${((totalExpenses / totalIncome) * 100).toFixed(1)}% of income`}
        changeDir="down"
      />
    </div>
  );
}