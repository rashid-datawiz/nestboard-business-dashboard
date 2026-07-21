import Database from "better-sqlite3";
const db = new Database("nestboard.db");
db.pragma("journal_mode = WAL");
export default db;