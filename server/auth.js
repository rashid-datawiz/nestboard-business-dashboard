import jwt from "jsonwebtoken";
const SECRET = process.env.JWT_SECRET || "nestboard_dev_secret";

export const sign = (u) => jwt.sign({ id: u.id, email: u.email }, SECRET, { expiresIn: "7d" });

export const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(header.split(" ")[1], SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};