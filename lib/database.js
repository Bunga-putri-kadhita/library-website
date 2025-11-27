import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  // ← ubah ke named export
  host: "localhost",
  user: "root",
  password: "",
  database: "sistem_perpustakaan",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
