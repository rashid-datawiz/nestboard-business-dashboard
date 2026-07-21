export default function TopProducts({ data }) {
  return (
    <div className="card">
      <div className="card-head"><h3>Top Products</h3><a className="link">View All</a></div>
      {data.map((p) => (
        <div key={p.name} className="product-row">
          <span className="prod-icon">📦</span>
          <div><b>{p.name}</b><span className="muted small">{p.sales} sales</span></div>
          <b className="price">${p.revenue.toLocaleString()}</b>
        </div>
      ))}
    </div>
  );
}