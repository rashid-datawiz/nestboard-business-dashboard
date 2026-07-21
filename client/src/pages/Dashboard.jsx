import { useEffect, useState, useCallback } from "react";
import api from "../api";
import { socket } from "../socket";
import { useAuth } from "../context/AuthContext";
import KpiCard from "../components/KpiCard";
import RevenueChart from "../components/RevenueChart";
import SalesChannel from "../components/SalesChannel";
import TopProducts from "../components/TopProducts";
import RecentOrders from "../components/RecentOrders";
import WidgetManager from "../components/WidgetManager";
import DateRangePicker from "../components/DateRangePicker";
import ExportMenu from "../components/ExportMenu";

const iso = (d) => d.toISOString().slice(0, 10);
const today = new Date();
const monthAgo = new Date(); monthAgo.setDate(today.getDate() - 30);

export default function Dashboard() {
  const { user, setUser } = useAuth();
  const [data, setData] = useState(null);
  const [from, setFrom] = useState(iso(monthAgo));
  const [to, setTo] = useState(iso(today));
  const [layout, setLayout] = useState(user?.layout || ["kpis","revenue","channels","products","orders"]);
  const [showManager, setShowManager] = useState(false);

  const load = useCallback(() => {
    api.get("/dashboard", { params: { from, to } }).then(r => setData(r.data));
  }, [from, to]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    socket.connect();
    socket.on("kpi:update", ({ label, value }) =>
      setData(d => d && { ...d, kpis: d.kpis.map(k => k.label === label ? { ...k, value } : k) }));
    return () => socket.disconnect();
  }, []);

  const onDate = (f, t) => { setFrom(f); setTo(t); };

  const saveLayout = async (nl) => {
    setLayout(nl);
    await api.put("/layout", { layout: nl });
    const u = { ...user, layout: nl };
    localStorage.setItem("user", JSON.stringify(u)); setUser(u);
  };

  if (!data) return <div className="loading">Loading…</div>;
  const has = (w) => layout.includes(w);

  return (
    <>
      <div className="greet-row">
        <div>
          <h1>Good morning, Rahul! 👋</h1>
          <p className="muted">Here's what's happening with your business today.</p>
        </div>
        <div className="actions">
          <DateRangePicker from={from} to={to} onChange={onDate} />
          <button className="btn" onClick={() => setShowManager(true)}>⚙️ Customize</button>
          <ExportMenu data={data} range={{ from, to }} />
        </div>
      </div>

      {has("kpis") && <div className="kpi-grid">{data.kpis.map((k,i) => <KpiCard key={i} {...k} />)}</div>}

      <div className="mid-grid">
        {has("revenue") && <RevenueChart data={data.revenue} />}
        {has("channels") && <SalesChannel data={data.channels} />}
        {has("products") && <TopProducts data={data.products} />}
      </div>

      {has("orders") && <RecentOrders data={data.orders} />}

      {showManager && <WidgetManager layout={layout} onSave={saveLayout} onClose={() => setShowManager(false)} />}
    </>
  );
}