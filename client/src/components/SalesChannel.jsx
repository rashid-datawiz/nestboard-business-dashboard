import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
const COLORS = ["#3b5bdb","#4c6ef5","#748ffc","#bac8ff"];
export default function SalesChannel({ data }) {
  return (
    <div className="card">
      <h3>Sales by Channel</h3>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={data} dataKey="percent" nameKey="name" innerRadius={45} outerRadius={70}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <ul className="legend">
        {data.map((c, i) => <li key={c.name}><span style={{background:COLORS[i]}}/> {c.name} <b>{c.percent}%</b></li>)}
      </ul>
    </div>
  );
}