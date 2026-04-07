import { useApp } from "../context/AppContext";

export default function RoleSwitcher() {
  const { role, setRole } = useApp();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <span className={`role-badge ${role}`}>
        {role === "admin" ? "⚡" : "👁"} {role.charAt(0).toUpperCase() + role.slice(1)}
      </span>
      <select
        className="filter-select"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={{ minWidth: 110 }}
        title="Switch role"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}