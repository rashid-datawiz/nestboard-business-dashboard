import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import { createServer } from "http";
import { Server } from "socket.io";
import db from "./db.js";
import { sign, authMiddleware } from "./auth.js";

const app = express();
app.use(cors());
app.use(express.json());
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: "*" } });

// ---- AUTH ----
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const u = db.prepare("SELECT * FROM users WHERE email=?").get(email);
  if (!u || !bcrypt.compareSync(password, u.password))
    return res.status(401).json({ error: "Invalid credentials" });
  res.json({ token: sign(u), user: { name: u.name, role: u.role, layout: JSON.parse(u.layout||"[]") } });
});
app.use("/api", authMiddleware); // everything below requires auth

// ---- DASHBOARD (with date filtering) ----
app.get("/api/dashboard", (req, res) => {
  const { from, to } = req.query;
  let revenue = db.prepare("SELECT * FROM revenue ORDER BY date").all();
  let orders  = db.prepare("SELECT * FROM orders ORDER BY date DESC").all();

  if (from && to) {
    revenue = revenue.filter(r => r.date >= from && r.date <= to);
    orders  = orders.filter(o => o.date >= from && o.date <= to);
  }

  // Recompute KPIs from filtered orders so the date picker actually changes numbers
  const totalRev = orders.reduce((s,o)=>s+o.amount,0);
  const kpis = [
    { label:"Total Revenue", value:`$${totalRev.toLocaleString(undefined,{minimumFractionDigits:2})}`, change:9.3 },
    { label:"Orders", value:orders.length.toLocaleString(), change:8.2 },
    { label:"Customers", value:new Set(orders.map(o=>o.customer)).size.toLocaleString(), change:5.1 },
    { label:"Avg Order Value", value:`$${orders.length?(totalRev/orders.length).toFixed(2):"0.00"}`, change:1.1 },
  ];

  res.json({
    kpis,
    revenue: revenue.map(r => ({ day: r.date.slice(5), thisWeek: r.thisWeek, lastWeek: r.lastWeek, date: r.date })),
    channels: db.prepare("SELECT * FROM channels").all(),
    products: db.prepare("SELECT * FROM products ORDER BY revenue DESC LIMIT 4").all(),
    orders: orders.slice(0, 5),
  });
});

// ---- MODULE ROUTES ----
app.get("/api/orders", (req, res) => {
  const { from, to, status, q } = req.query;
  let rows = db.prepare("SELECT * FROM orders ORDER BY date DESC").all();
  if (from && to) rows = rows.filter(o => o.date >= from && o.date <= to);
  if (status && status !== "All") rows = rows.filter(o => o.status === status);
  if (q) rows = rows.filter(o => (o.customer+o.ref).toLowerCase().includes(q.toLowerCase()));
  res.json(rows);
});
app.get("/api/products",  (req,res)=>res.json(db.prepare("SELECT * FROM products ORDER BY revenue DESC").all()));
app.get("/api/customers", (req,res)=>res.json(db.prepare("SELECT * FROM customers ORDER BY spent DESC").all()));
app.get("/api/messages",  (req,res)=>res.json(db.prepare("SELECT * FROM messages ORDER BY date DESC").all()));
app.get("/api/events",    (req,res)=>res.json(db.prepare("SELECT * FROM events ORDER BY date").all()));
app.get("/api/social",    (req,res)=>res.json(db.prepare("SELECT * FROM social").all()));
app.get("/api/analytics", (req,res)=>res.json({
  revenue: db.prepare("SELECT * FROM revenue ORDER BY date").all(),
  channels: db.prepare("SELECT * FROM channels").all(),
  social: db.prepare("SELECT * FROM social").all(),
}));
app.get("/api/sales", (req,res)=>{
  const orders = db.prepare("SELECT * FROM orders").all();
  const byChannel = {};
  orders.forEach(o => byChannel[o.channel] = (byChannel[o.channel]||0)+o.amount);
  res.json({ byChannel, total: orders.reduce((s,o)=>s+o.amount,0), count: orders.length });
});
app.get("/api/reports", (req,res)=>res.json({
  kpis: db.prepare("SELECT * FROM kpis").all(),
  products: db.prepare("SELECT * FROM products ORDER BY revenue DESC").all(),
  customers: db.prepare("SELECT * FROM customers ORDER BY spent DESC").all(),
}));

// ---- LAYOUT ----
app.put("/api/layout", (req,res)=>{
  db.prepare("UPDATE users SET layout=? WHERE id=?").run(JSON.stringify(req.body.layout), req.user.id);
  res.json({ ok:true });
});

// ---- REAL-TIME ----
setInterval(() => {
  const kpi = db.prepare("SELECT * FROM kpis WHERE label='Orders'").get();
  const v = parseInt(kpi.value.replace(/,/g,"")) + Math.floor(Math.random()*4);
  db.prepare("UPDATE kpis SET value=? WHERE id=?").run(v.toLocaleString(), kpi.id);
  io.emit("kpi:update", { label:"Orders", value:v.toLocaleString() });
}, 5000);

const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, ()=>console.log(`🚀 API on :${PORT}`));