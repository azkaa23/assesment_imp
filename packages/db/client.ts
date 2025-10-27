import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import "dotenv/config";

console.log("✅ Loaded DATABASE_URL =", process.env.DATABASE_URL);


const pool = new Pool({
  host: "127.0.0.1",
  port: 5432,
  database: "postgres",
  user: "azka_mubarok",
  password: "yorforger12",
  ssl: false,
  allowExitOnIdle: true,
});

export const db = drizzle(pool);
