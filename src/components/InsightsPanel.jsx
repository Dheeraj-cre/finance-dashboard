import { useApp } from "../context/AppContext";

const InsightsPanel = () => {
  const { transactions } = useApp();

  const data = transactions || [];

  // 💡 Currency Formatter (BEST PRACTICE)
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);

  const categoryMap = {};
  data.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  let highestCategory = "—";
  let maxAmount = 0;

  for (let key in categoryMap) {
    if (categoryMap[key] > maxAmount) {
      maxAmount = categoryMap[key];
      highestCategory = key;
    }
  }

  const income = data
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = data
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const savingsRate =
    income > 0
      ? (((income - expense) / income) * 100).toFixed(1)
      : "0.0";

  return (
    <div className="insights">
      <h2>Insights</h2>

      {data.length === 0 ? (
        <p>No data available</p>
      ) : (
        <div className="insight-cards">
          <div className="insight-card">
            <h4>Top Spending Category</h4>
            <p>{highestCategory}</p>
            <div className="card-footer text-muted">
              {formatCurrency(maxAmount)} total
            </div>
          </div>

          <div className="insight-card">
            <h4>Total Income</h4>
            <p className="text-income">
              {formatCurrency(income)}
            </p>
          </div>

          <div className="insight-card">
            <h4>Savings Rate</h4>
            <p>{savingsRate}%</p>
            <div className="card-footer text-muted">
              of total income saved
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InsightsPanel;