import db from "./db.js";
import bcrypt from "bcryptjs";

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT, email TEXT UNIQUE, password TEXT, role TEXT, layout TEXT
  );
  CREATE TABLE IF NOT EXISTS kpis (id INTEGER PRIMARY KEY, label TEXT, value TEXT, change REAL, icon TEXT);
  CREATE TABLE IF NOT EXISTS revenue (id INTEGER PRIMARY KEY, date TEXT, thisWeek REAL, lastWeek REAL);
  CREATE TABLE IF NOT EXISTS channels (id INTEGER PRIMARY KEY, name TEXT, percent REAL);
  CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY, name TEXT, sku TEXT, category TEXT, stock INTEGER, price REAL, sales INTEGER, revenue REAL);
  CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY, ref TEXT, customer TEXT, date TEXT, amount REAL, status TEXT, channel TEXT);
  CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY, name TEXT, email TEXT, orders INTEGER, spent REAL, joined TEXT, status TEXT);
  CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY, sender TEXT, subject TEXT, preview TEXT, date TEXT, read INTEGER);
  CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY, title TEXT, date TEXT, type TEXT);
  CREATE TABLE IF NOT EXISTS social (id INTEGER PRIMARY KEY, platform TEXT, followers INTEGER, engagement REAL, posts INTEGER);
`);

["kpis","revenue","channels","products","orders","customers","messages","events","social"]
  .forEach(t => db.exec(`DELETE FROM ${t}`));

const hash = bcrypt.hashSync("demo123", 10);
db.prepare(`INSERT OR IGNORE INTO users (name,email,password,role,layout) VALUES (?,?,?,?,?)`)
  .run("Rahul Mehta","demo@nestboard.com",hash,"Admin",
    JSON.stringify(["kpis","revenue","channels","products","orders"]));

const kStmt = db.prepare("INSERT INTO kpis (label,value,change,icon) VALUES (?,?,?,?)");
[["Total Revenue","$48,924.32",9.3,"revenue"],["Orders","1,245",8.2,"orders"],
 ["Customers","3,842",5.1,"customers"],["Conversion Rate","3.62%",1.1,"conversion"]]
 .forEach(k => kStmt.run(...k));

// Revenue with REAL DATES for date filtering (last 30 days)
const rStmt = db.prepare("INSERT INTO revenue (date,thisWeek,lastWeek) VALUES (?,?,?)");
for (let i = 29; i >= 0; i--) {
  const d = new Date(); d.setDate(d.getDate() - i);
  rStmt.run(d.toISOString().slice(0,10),
    Math.round(4000 + Math.random()*11000), Math.round(3000 + Math.random()*9000));
}

const cStmt = db.prepare("INSERT INTO channels (name,percent) VALUES (?,?)");
[["Direct",38],["Google",30],["Marketplaces",22],["Social",10]].forEach(c => cStmt.run(...c));

const pStmt = db.prepare("INSERT INTO products (name,sku,category,stock,price,sales,revenue) VALUES (?,?,?,?,?,?,?)");
[["Wireless Headphones","WH-001","Audio",48,75.64,232,17548],
 ["Smart Speaker","SS-002","Audio",12,87.75,106,9302],
 ["Smartwatch","SW-003","Wearables",5,41.78,124,5181],
 ["Bluetooth Earbuds","BE-004","Audio",120,32.99,410,13525],
 ["USB-C Cable","UC-005","Accessories",340,9.99,890,8891],
 ["Laptop Stand","LS-006","Accessories",0,29.50,67,1976],
 ["Webcam HD","WC-007","Peripherals",23,54.00,145,7830]].forEach(p => pStmt.run(...p));

// Orders across a date range for filtering + "View All"
const oStmt = db.prepare("INSERT INTO orders (ref,customer,date,amount,status,channel) VALUES (?,?,?,?,?,?)");
const names = ["Akira Sharma","Rohan Dix","Ishita Kapoor","Vikram Iyer","Priya Nair","Sam Cole","Lena Zhou","Omar Ali","Maya Roy","Jack Lee"];
const statuses = ["Shipped","Processing","Pending","Delivered","Cancelled"];
const chans = ["Direct","Google","Marketplaces","Social"];
for (let i = 0; i < 60; i++) {
  const d = new Date(); d.setDate(d.getDate() - Math.floor(Math.random()*30));
  oStmt.run(`#${(2900 - i)}`, names[i % names.length], d.toISOString().slice(0,10),
    Math.round(50 + Math.random()*450), statuses[i % statuses.length], chans[i % chans.length]);
}

const cuStmt = db.prepare("INSERT INTO customers (name,email,orders,spent,joined,status) VALUES (?,?,?,?,?,?)");
names.forEach((n,i) => cuStmt.run(n, n.toLowerCase().replace(" ",".")+"@mail.com",
  Math.floor(2+Math.random()*20), Math.round(200+Math.random()*4000),
  `2024-${String(1+i%12).padStart(2,'0')}-15`, i%4===0?"VIP":"Active"));

const mStmt = db.prepare("INSERT INTO messages (sender,subject,preview,date,read) VALUES (?,?,?,?,?)");
[["Akira Sharma","Order #2899 question","Hi, when will my order ship?","2025-05-18",0],
 ["Supplier Co.","Restock confirmation","Your PO has been confirmed for...","2025-05-17",0],
 ["Priya Nair","Return request","I'd like to return the smartwatch...","2025-05-16",1],
 ["Marketing Team","Campaign results","The spring campaign delivered a 4.2x ROAS...","2025-05-15",1]]
 .forEach(m => mStmt.run(...m));

const eStmt = db.prepare("INSERT INTO events (title,date,type) VALUES (?,?,?)");
[["Team standup","2025-05-19","meeting"],["Inventory audit","2025-05-21","task"],
 ["Payroll run","2025-05-25","finance"],["Summer sale launch","2025-05-28","marketing"]]
 .forEach(e => eStmt.run(...e));

const sStmt = db.prepare("INSERT INTO social (platform,followers,engagement,posts) VALUES (?,?,?,?)");
[["Instagram",12400,4.8,86],["Facebook",8900,2.1,54],
 ["Twitter/X",5600,1.9,120],["TikTok",21300,7.3,42]].forEach(s => sStmt.run(...s));

console.log(" DB seeded (all modules). Login: demo@nestboard.com / demo123");