import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const nav = [
  { to: "/",          label: "Dashboard", icon: "▦" },
  { to: "/analytics", label: "Analytics", icon: "📈" },
  { to: "/sales",     label: "Sales",     icon: "🏷️" },
  { to: "/customers", label: "Customers", icon: "👥" },
  { to: "/products",  label: "Products",  icon: "📦" },
  { to: "/orders",    label: "Orders",    icon: "🧾" },
  { to: "/reports",   label: "Reports",   icon: "📄" },
  { to: "/messages",  label: "Messages",  icon: "💬" },
  { to: "/calendar",  label: "Calendar",  icon: "📅" },
  { to: "/settings",  label: "Settings",  icon: "⚙️" },
];

export default function Sidebar() {
  const { logout } = useAuth();
  return (
    <aside className="sidebar">
      <div className="brand"><span className="logo-badge">N</span> NestBoard</div>
      <nav>
        {nav.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.to === "/"}
            className={({ isActive }) => (isActive ? "active" : "")}>
            {n.icon} {n.label}
          </NavLink>
        ))}
      </nav>
      <div className="pro-card">
        <b>🔓 Upgrade to Pro</b>
        <p className="small">Unlock advanced analytics and custom reports.</p>
        <button className="btn primary sm">Upgrade Now</button>
      </div>
      <a className="help" onClick={logout}>↩ Log out</a>
    </aside>
  );
}