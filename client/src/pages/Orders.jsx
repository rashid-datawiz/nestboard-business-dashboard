import { useEffect, useState } from "react";
import api from "../api";
import { exportXLSX, exportPDF } from "../utils/exporters";

const badge = { Shipped:"blue", Processing:"amber", Pending:"amber", Delivered:"green", Cancelled:"red" };
const PAGE = 10;

export default function Orders() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  useEffect(() => {
    api.get("/orders", { params: { q, status } }).then(r => { setRows(r.data); setPage(1); });
  }, [q, status]);

  const totalPages = Math.ceil(rows.length / PAGE) || 1;
  const view = rows.slice((page-1)*PAGE, page*PAGE);

  return (
    <>
      <div className="greet-row">
        <div><h1>Orders</h1><p className="muted">{rows.length} total orders in database</p></div>
        <div className="actions">
          <button className="btn" onClick={() => exportXLSX(rows, "all-orders.xlsx", "Orders")}>📊 XLSX</button>
          <button className="btn primary" onClick={() => exportPDF({
            title: "All Orders", columns: ["Order","Customer","Date","Amount","Status","Channel"],
            rows: rows.map(o => [o.ref,o.customer,o.date,`$${o.amount}`,o.status,o.channel]),
            filename: "all-orders.pdf" })}>📄 PDF</button>
        </div>
      </div>

      <div className="card">
        <div className="filters">
          <input placeholder="🔍 Search customer or order ID…" value={q} onChange={e=>setQ(e.target.value)} />
          <select value={status} onChange={e=>setStatus(e.target.value)}>
            {["All","Pending","Processing","Shipped","Delivered","Cancelled"].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <table className="orders">
          <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Channel</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>
            {view.map(o => (
              <tr key={o.id}>
                <td>{o.ref}</td><td>{o.customer}</td><td>{o.date}</td><td>{o.channel}</td>
                <td>${o.amount.toFixed(2)}</td>
                <td><span className={`badge ${badge[o.status]||"blue"}`}>{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">
          <button className="btn" disabled={page===1} onClick={()=>setPage(p=>p-1)}>‹ Prev</button>
          <span>Page {page} of {totalPages}</span>
          <button className="btn" disabled={page===totalPages} onClick={()=>setPage(p=>p+1)}>Next ›</button>
        </div>
      </div>
    </>
  );
}