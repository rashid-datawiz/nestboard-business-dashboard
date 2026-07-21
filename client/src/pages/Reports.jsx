import { useEffect, useState } from "react";
import api from "../api";
import { exportPDF, exportXLSX } from "../utils/exporters";
export default function Reports() {
  const [d, setD] = useState(null);
  useEffect(() => { api.get("/reports").then(r => setD(r.data)); }, []);
  if (!d) return <div className="loading">Loading…</div>;
  return (
    <>
      <div className="greet-row"><div><h1>Reports</h1><p className="muted">Generate & download business reports</p></div></div>
      <div className="kpi-grid">
        {[
          { t:"Sales Report", desc:"All product revenue", act:()=>exportPDF({title:"Sales Report",columns:["Product","Sales","Revenue"],rows:d.products.map(p=>[p.name,p.sales,`$${p.revenue}`]),filename:"sales-report.pdf"}) },
          { t:"Customer Report", desc:"Customer spend analysis", act:()=>exportXLSX(d.customers,"customer-report.xlsx","Customers") },
          { t:"Inventory Report", desc:"Current stock levels", act:()=>exportXLSX(d.products,"inventory-report.xlsx","Inventory") },
          { t:"KPI Summary", desc:"Executive overview", act:()=>exportPDF({title:"KPI Summary",columns:["Metric","Value"],rows:d.kpis.map(k=>[k.label,k.value]),filename:"kpi-summary.pdf"}) },
        ].map(r=>(
          <div className="card" key={r.t}>
            <h3>{r.t}</h3><p className="muted small">{r.desc}</p>
            <button className="btn primary sm" style={{marginTop:12}} onClick={r.act}>⬇ Download</button>
          </div>
        ))}
      </div>
    </>
  );
}