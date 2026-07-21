import { useState } from "react";
const ALL = [
  { id: "kpis", label: "KPI Cards" },
  { id: "revenue", label: "Revenue Overview" },
  { id: "channels", label: "Sales by Channel" },
  { id: "products", label: "Top Products" },
  { id: "orders", label: "Recent Orders" },
];
export default function WidgetManager({ layout, onSave, onClose }) {
  const [sel, setSel] = useState(layout);
  const toggle = (id) => setSel((s) => s.includes(id) ? s.filter(x => x!==id) : [...s, id]);
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Customize Dashboard</h3>
        <p className="muted small">Toggle widgets on or off. Saved to your profile.</p>
        {ALL.map((w) => (
          <label key={w.id} className="widget-toggle">
            <input type="checkbox" checked={sel.includes(w.id)} onChange={() => toggle(w.id)} />
            {w.label}
          </label>
        ))}
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={() => { onSave(sel); onClose(); }}>Save Layout</button>
        </div>
      </div>
    </div>
  );
}