import { useEffect, useState } from "react";
import api from "../api";
export default function Products() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get("/products").then(r => setRows(r.data)); }, []);
  const stockBadge = (s) => s === 0 ? "red" : s < 15 ? "amber" : "green";
  return (
    <>
      <div className="greet-row"><div><h1>Products & Inventory</h1><p className="muted">{rows.length} SKUs</p></div></div>
      <div className="card">
        <table className="orders">
          <thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Price</th><th>Stock</th><th>Sales</th><th>Revenue</th></tr></thead>
          <tbody>{rows.map(p=>(
            <tr key={p.id}><td>{p.name}</td><td>{p.sku}</td><td>{p.category}</td><td>${p.price}</td>
              <td><span className={`badge ${stockBadge(p.stock)}`}>{p.stock===0?"Out":p.stock}</span></td>
              <td>{p.sales}</td><td>${p.revenue.toLocaleString()}</td></tr>))}
          </tbody>
        </table>
      </div>
    </>
  );
}