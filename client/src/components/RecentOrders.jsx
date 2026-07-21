import { Link } from "react-router-dom";
const badge = { Shipped:"blue", Processing:"amber", Pending:"amber", Delivered:"green", Cancelled:"red" };

export default function RecentOrders({ data }) {
  return (
    <div className="card">
      <div className="card-head">
        <h3>Recent Orders</h3>
        <Link className="link" to="/orders">View All Orders →</Link>
      </div>
      <table className="orders">
        <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>
          {data.map((o) => (
            <tr key={o.id}>
              <td>{o.ref}</td><td>{o.customer}</td><td>{o.date}</td>
              <td>${o.amount.toFixed(2)}</td>
              <td><span className={`badge ${badge[o.status]||"blue"}`}>{o.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}