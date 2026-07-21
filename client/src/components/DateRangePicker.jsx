import { useState } from "react";

// quick presets + custom range
export default function DateRangePicker({ from, to, onChange }) {
  const [open, setOpen] = useState(false);

  const preset = (days) => {
    const t = new Date();
    const f = new Date(); f.setDate(f.getDate() - days);
    onChange(f.toISOString().slice(0,10), t.toISOString().slice(0,10));
    setOpen(false);
  };

  return (
    <div className="dp-wrap">
      <button className="chip" onClick={() => setOpen(!open)}>
        📅 {from} → {to} ▾
      </button>
      {open && (
        <div className="dp-panel">
          <div className="dp-presets">
            <button onClick={() => preset(7)}>Last 7 days</button>
            <button onClick={() => preset(14)}>Last 14 days</button>
            <button onClick={() => preset(30)}>Last 30 days</button>
          </div>
          <label>From <input type="date" value={from} onChange={(e)=>onChange(e.target.value,to)} /></label>
          <label>To <input type="date" value={to} onChange={(e)=>onChange(from,e.target.value)} /></label>
          <button className="btn primary sm" onClick={()=>setOpen(false)}>Apply</button>
        </div>
      )}
    </div>
  );
}