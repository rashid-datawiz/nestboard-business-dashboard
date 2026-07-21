export default function KpiCard({ label, value, change }) {
  const up = change >= 0;
  return (
    <div className="card kpi">
      <span className="muted">{label}</span>
      <h2>{value}</h2>
      <span className={up ? "up" : "down"}>{up ? "▲" : "▼"} {Math.abs(change)}% <span className="muted small">vs last week</span></span>
    </div>
  );
}