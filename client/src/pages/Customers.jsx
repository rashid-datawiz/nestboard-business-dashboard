import { useEffect, useState } from "react";
import api from "../api";
export default function Customers() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get("/customers").then(r => setRows(r.data)); }, []);
  return (
    <>
      <div className="greet-row"><div><h1>Customers</h1><p className="muted">{rows.length} customers</p></div></div>
      <div className="card">
        <table className="orders">
          <thead><tr><th>Name</th><th>Email</th><th>Orders</th><th>Total Spent</th><th>Joined</th><th>Status</th></tr></thead>
          <tbody>{rows.map(c=>(
            <tr key={c.id}><td>{c.name}</td><td>{c.email}</td><td>{c.orders}</td>
              <td>${c.spent.toLocaleString()}</td><td>{c.joined}</td>
              <td><span className={`badge ${c.status==="VIP"?"green":"blue"}`}>{c.status}</span></td></tr>))}
          </tbody>
        </table>
      </div>
    </>
  );
}