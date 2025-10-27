import { fileURLToPath } from "url";
import path from "path";
import { config } from "dotenv";

// ✅ Bikin __dirname secara manual (karena ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Load .env dari root
console.log("🧭 .env path:", path.resolve(__dirname, "../../../.env"));
config({ path: path.resolve(__dirname, "../../../.env") });
console.log("✅ DATABASE_URL =", process.env.DATABASE_URL);

import { serve } from "@hono/node-server";
import app from "./index";

const port = Number(process.env.PORT ?? 8787);

serve({
  fetch: app.fetch,
  port,
});

console.log(`🚀 API running on http://localhost:${port}`);
