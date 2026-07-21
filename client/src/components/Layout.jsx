import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user } = useAuth();
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <header className="topbar">
          <input className="search" placeholder="Search anything..." />
          <div className="profile">
            <div className="avatar">RM</div>
            <div><b>{user?.name}</b><span className="muted small">{user?.role}</span></div>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}