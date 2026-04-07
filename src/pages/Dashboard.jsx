import { useApp } from "../context/AppContext";
import DashboardCards from "../components/DashboardCards";
import { LineChart, DonutChart } from "../components/Chart.jsx";
import TransactionsTable from "../components/TransactionsTable";
import InsightsPanel from "../components/InsightsPanel";

export default function Dashboard() {
  const { activeTab } = useApp();

  if (activeTab === "transactions") {
    return (
      <div className="page-content">
        <div className="card" style={{ padding: 24 }}>
          <TransactionsTable />
        </div>
      </div>
    );
  }

  if (activeTab === "insights") {
    return (
      <div className="page-content">
        <InsightsPanel />
      </div>
    );
  }

  return (
    <div className="page-content">
      <DashboardCards />
      <div className="charts-grid">
        <div className="card chart-card">
          <div className="chart-card-header">
            <div>
              <div className="chart-card-title">Balance Trend</div>
              <div className="chart-card-sub">Monthly income, expenses & net balance</div>
            </div>
          </div>
          <LineChart />
        </div>
        <div className="card chart-card">
          <div className="chart-card-header">
            <div>
              <div className="chart-card-title">Spending by Category</div>
              <div className="chart-card-sub">Expense breakdown</div>
            </div>
          </div>
          <DonutChart />
        </div>
      </div>
      <div className="card" style={{ padding: 24 }}>
        <TransactionsTable />
      </div>
    </div>
  );
}