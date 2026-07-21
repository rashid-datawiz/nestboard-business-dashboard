import { useEffect, useState } from "react";
import api from "../api";
import KpiCard from "../components/KpiCard";

export default function Sales() {
  const [d, setD] = useState(null);
  useEffect(() => { api.get("/sales").then(r => setD(r.data)); }, []);
  if (!d) return <div className="loading">Loading…</div>;
  return (
    <>
      <div className="greet-row"><div><h1>Sales</h1><p className="muted">Revenue by channel</p></div></div>
      <div className="kpi-grid">
        <KpiCard label="Total Sales" value={`$${d.total.toLocaleString()}`} change={9.3}/>
        <KpiCard label="Transactions" value={d.count} change={8.2}/>
        <KpiCard label="Avg Order" value={`$${(d.total/d.count).toFixed(2)}`} change={2.4}/>
        <KpiCard label="Refund Rate" value="1.2%" change={-0.3}/>
      </div>
      <div className="card">
        <h3>Sales by Channel</h3>
        <table className="orders">
          <thead><tr><th>Channel</th><th>Revenue</th></tr></thead>
          <tbody>{Object.entries(d.byChannel).map(([k,v])=>(
            <tr key={k}><td>{k}</td><td>${v.toLocaleString()}</td></tr>))}</tbody>
        </table>
      </div>
    </>
  );
}