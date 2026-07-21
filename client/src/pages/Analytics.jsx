import { useEffect, useState } from "react";
import api from "../api";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Analytics() {
  const [d, setD] = useState(null);
  useEffect(() => { api.get("/analytics").then(r => setD(r.data)); }, []);
  if (!d) return <div className="loading">Loading…</div>;
  return (
    <>
      <div className="greet-row"><div><h1>Analytics</h1><p className="muted">Performance trends & channel breakdown</p></div></div>
      <div className="mid-grid">
        <div className="card wide">
          <h3>Revenue Trend (30 days)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={d.revenue.map(r=>({...r,day:r.date.slice(5)}))}>
              <XAxis dataKey="day"/><YAxis/><Tooltip/>
              <Line dataKey="thisWeek" stroke="#3b5bdb" strokeWidth={2}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3>Social Engagement</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={d.social}><XAxis dataKey="platform"/><YAxis/><Tooltip/>
              <Bar dataKey="engagement" fill="#4c6ef5" radius={[6,6,0,0]}/></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}