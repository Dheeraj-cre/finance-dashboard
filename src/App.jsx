import { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Dashboard from "./pages/Dashboard";
import RoleSwitcher from "./components/RoleSwitcher";
import "./styles/global.css";

const NAV_ITEMS = [
  { id: "dashboard", icon: "◈", label: "Dashboard" },
  { id: "transactions", icon: "⇄", label: "Transactions" },
  { id: "insights", icon: "◉", label: "Insights" },
];

const PAGE_TITLES = {
  dashboard: { title: "Dashboard", sub: "Financial overview" },
  transactions: { title: "Transactions", sub: "Manage your transactions" },
  insights: { title: "Insights", sub: "Deep financial analysis" },
};

function AppShell() {
  const { activeTab, setActiveTab, darkMode, setDarkMode } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentPage = PAGE_TITLES[activeTab];

  return (
    <div className="app-layout">
      <div className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`} onClick={() => setSidebarOpen(false)} />

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <a href="#" className="logo-mark" style={{ textDecoration: "none" }}>
            <div className="logo-icon">💎</div>
            <div>
              <div className="logo-text">FinFlow</div>
              <div className="logo-sub">Finance Tracker</div>
            </div>
          </a>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-label">Navigation</div>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px" }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>Dark Mode</span>
            <label className="toggle">
              <input type="checkbox" checked={darkMode} onChange={e => setDarkMode(e.target.checked)} />
              <div className="toggle-track" />
              <div className="toggle-thumb" />
            </label>
          </div>
        </div>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button className="hamburger-btn" onClick={() => setSidebarOpen(o => !o)}>☰</button>
            <div className="topbar-left">
              <h1>{currentPage.title}</h1>
              <p>{currentPage.sub}</p>
            </div>
          </div>
          <div className="topbar-right">
            <RoleSwitcher />
          </div>
        </header>

        <main>
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}