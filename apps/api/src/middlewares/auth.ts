import { Context, Next } from "hono";
import { verifyJwt } from "../utils/jwt";

export async function auth(c: Context, next: Next) {
  const token = c.req.header("authorization")?.split(" ")[1];
  if (!token) return c.json({ error: "Unauthorized" }, 401);

  const user = verifyJwt<{ id: string; email: string }>(token);
  if (!user) return c.json({ error: "Invalid token" }, 401);

  c.set("user", user);
  await next();
}
