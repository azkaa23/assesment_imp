import { Hono } from "hono";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "../db";
import { users } from "../../../../packages/db/schema.ts";
import { eq } from "drizzle-orm";
import { signJwt } from "../utils/jwt";

const r = new Hono();

r.post("/signup", async (c) => {
  const body = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    name: z.string().min(1)
  }).parse(await c.req.json());

  const exist = await db.select().from(users).where(eq(users.email, body.email));
  if (exist.length) return c.json({ error: "Email used" }, 409);

  const hash = await bcrypt.hash(body.password, 10);
  await db.insert(users).values({ email: body.email, password: hash, name: body.name });
  return c.json({ message: "User created" });
});

r.post("/signin", async (c) => {
  const { email, password } = await c.req.json();
  const found = await db.select().from(users).where(eq(users.email, email));
  if (!found.length) return c.json({ error: "Invalid credentials" }, 401);

  const ok = await bcrypt.compare(password, found[0].password);
  if (!ok) return c.json({ error: "Invalid credentials" }, 401);

  const token = signJwt({ id: found[0].id, email });
  return c.json({ token, user: { id: found[0].id, email, name: found[0].name } });
});

export default r;
