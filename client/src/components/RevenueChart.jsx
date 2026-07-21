import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
export default function RevenueChart({ data }) {
  return (
    <div className="card wide">
      <div className="card-head"><h3>Revenue Overview</h3><span className="chip">Weekly</span></div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <XAxis dataKey="day" /><YAxis /><Tooltip />
          <Line type="monotone" dataKey="thisWeek" stroke="#3b5bdb" strokeWidth={2} />
          <Line type="monotone" dataKey="lastWeek" stroke="#adb5bd" strokeDasharray="4 4" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}