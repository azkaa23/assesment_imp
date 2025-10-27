import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import auth from "./routes/auth";
import posts from "./routes/posts";

const app = new Hono();
app.use("*", logger());
app.use("*", cors({ origin: "http://localhost:3000", credentials: true }));
app.get("/", (c) => c.json({ ok: true }));
app.route("/auth", auth);
app.route("/posts", posts);
export default app;
