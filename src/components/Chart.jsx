import { useApp } from "../context/AppContext";
import { monthlyBalanceData, categoryColors } from "../data/mockData";

// ─── Line Chart ────────────────────────────────────────────────────────────────
export function LineChart() {
  const W = 560, H = 200, PX = 48, PY = 20;
  const cW = W - PX * 2, cH = H - PY * 2;

  const values = monthlyBalanceData.map(d => d.balance);
  const incomes = monthlyBalanceData.map(d => d.income);
  const expenses = monthlyBalanceData.map(d => d.expenses);
  const allVals = [...values, ...incomes, ...expenses];
  const minV = 0, maxV = Math.max(...allVals) * 1.1;
  const n = monthlyBalanceData.length;

  const x = i => PX + (i / (n - 1)) * cW;
  const y = v => PY + cH - ((v - minV) / (maxV - minV)) * cH;

  function pts(arr) { return arr.map((v, i) => `${x(i)},${y(v)}`).join(" "); }
  function area(arr) {
    const p = arr.map((v, i) => `${x(i)},${y(v)}`).join(" L ");
    return `M ${x(0)},${y(arr[0])} L ${p} L ${x(n - 1)},${PY + cH} L ${PX},${PY + cH} Z`;
  }

  const gridLines = 4;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto" }}>
      <defs>
        <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
      </defs>

      {Array.from({ length: gridLines + 1 }).map((_, i) => {
        const gy = PY + (i / gridLines) * cH;
        const gv = maxV - (i / gridLines) * maxV;
        return (
          <g key={i}>
            <line x1={PX} y1={gy} x2={PX + cW} y2={gy} stroke="var(--border)" strokeWidth="1" strokeDasharray="4,4" />
            <text x={PX - 6} y={gy + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)">
              ${(gv / 1000).toFixed(0)}k
            </text>
          </g>
        );
      })}

      <path d={area(values)} fill="url(#balGrad)" />
      <polyline points={pts(incomes)} fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.6" />
      <polyline points={pts(expenses)} fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.6" />
      <polyline points={pts(values)} fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {values.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r="4" fill="#3b82f6" stroke="var(--bg-card)" strokeWidth="2" />
      ))}

      {monthlyBalanceData.map((d, i) => (
        <text key={i} x={x(i)} y={H - 4} textAnchor="middle" fontSize="10" fill="var(--text-muted)">{d.month}</text>
      ))}

      <g transform={`translate(${PX + 8}, ${PY + 8})`}>
        {[["Balance", "#3b82f6", ""], ["Income", "#10b981", "4,3"], ["Expenses", "#ef4444", "4,3"]].map(([label, color, dash], i) => (
          <g key={i} transform={`translate(${i * 90}, 0)`}>
            <line x1="0" y1="6" x2="16" y2="6" stroke={color} strokeWidth="2" strokeDasharray={dash} />
            <text x="20" y="10" fontSize="10" fill="var(--text-secondary)">{label}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

// ─── Donut Chart ───────────────────────────────────────────────────────────────
export function DonutChart() {
  const { transactions } = useApp();
  const expenses = transactions.filter(t => t.type === "expense");
  const total = expenses.reduce((s, t) => s + t.amount, 0);

  const byCategory = {};
  expenses.forEach(t => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  });

  const sorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const R = 70, r = 46, cx = 90, cy = 90;

  let startAngle = -Math.PI / 2;
  const slices = sorted.map(([cat, val]) => {
    const sweep = (val / total) * 2 * Math.PI;
    const endAngle = startAngle + sweep;
    const x1 = cx + R * Math.cos(startAngle), y1 = cy + R * Math.sin(startAngle);
    const x2 = cx + R * Math.cos(endAngle), y2 = cy + R * Math.sin(endAngle);
    const ix1 = cx + r * Math.cos(endAngle), iy1 = cy + r * Math.sin(endAngle);
    const ix2 = cx + r * Math.cos(startAngle), iy2 = cy + r * Math.sin(startAngle);
    const lg = sweep > Math.PI ? 1 : 0;
    const d = `M ${x1} ${y1} A ${R} ${R} 0 ${lg} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${r} ${r} 0 ${lg} 0 ${ix2} ${iy2} Z`;
    const sa = startAngle;
    // startAngle = endAngle;
    return { cat, val, d, color: categoryColors[cat] || "#94a3b8", pct: ((val / total) * 100).toFixed(1), sa };
  });

  const fmt = n => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  return (
    <div>
      <svg viewBox="0 0 180 180" style={{ width: 180, height: 180, display: "block", margin: "0 auto" }}>
        {slices.map((s, i) => (
          <path key={i} d={s.d} fill={s.color} stroke="var(--bg-card)" strokeWidth="2">
            <title>{s.cat}: {s.pct}%</title>
          </path>
        ))}
        <circle cx={cx} cy={cy} r={r - 2} fill="var(--bg-card)" />
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">
          {fmt(total)}
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle" fontSize="9" fill="var(--text-muted)">Total Spend</text>
      </svg>

      <div className="donut-legend">
        {slices.map((s, i) => (
          <div key={i} className="legend-item">
            <span className="legend-label">
              <span className="legend-dot" style={{ background: s.color }} />
              {s.cat}
            </span>
            <span className="legend-value">{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
