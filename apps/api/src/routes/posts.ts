import { Hono } from "hono";
import { z } from "zod";
import { db } from "../db";
import { posts } from "../../../../packages/db/schema.ts";
import { and, desc, eq, sql } from "drizzle-orm";
import { auth } from "../middlewares/auth";

const r = new Hono();

// GET /posts?page=1&limit=10
r.get("/", async (c) => {
  const page = Math.max(1, Number(c.req.query("page") ?? 1));
  const limit = Math.min(50, Math.max(1, Number(c.req.query("limit") ?? 10)));
  const offset = (page - 1) * limit;

  // ✅ Native Drizzle query
  const data = await db
    .select()
    .from(posts)
    .orderBy(desc(posts.createdAt))
    .limit(limit)
    .offset(offset);

  // ✅ Hitung total posts
  const [{ count }] = await db
    .select({ count: sql<number>`cast(count(*) as int)` })
    .from(posts);

  const total = Number(count ?? 0);
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const hasNext = page < totalPages;

  return c.json({ data, page, limit, total, totalPages, hasNext });
});

// GET /posts/:id
r.get("/:id", async (c) => {
  const id = c.req.param("id");
  const rows = await db.select().from(posts).where(eq(posts.id, id)).limit(1);
  if (!rows.length) return c.json({ error: "Not found" }, 404);
  return c.json(rows[0]);
});

const PostDto = z.object({
  title: z.string().min(1).max(150),
  content: z.string().min(1),
});

// POST /posts (protected)
r.post("/", auth, async (c) => {
  const user = c.get("user") as { id: string };
  const body = PostDto.parse(await c.req.json());
  const [created] = await db
    .insert(posts)
    .values({ ...body, userId: user.id })
    .returning();
  return c.json(created, 201);
});

// PATCH /posts/:id (protected, owner only)
r.patch("/:id", auth, async (c) => {
  const id = c.req.param("id");
  const user = c.get("user") as { id: string };
  const body = PostDto.partial().parse(await c.req.json());

  const [updated] = await db
    .update(posts)
    .set({ ...body, updatedAt: sql`now()` })
    .where(and(eq(posts.id, id), eq(posts.userId, user.id)))
    .returning();

  if (!updated) return c.json({ error: "Not found or forbidden" }, 404);
  return c.json(updated);
});

// DELETE /posts/:id (protected, owner only)
r.delete("/:id", auth, async (c) => {
  const id = c.req.param("id");
  const user = c.get("user") as { id: string };

  const [deleted] = await db
    .delete(posts)
    .where(and(eq(posts.id, id), eq(posts.userId, user.id)))
    .returning();

  if (!deleted) return c.json({ error: "Not found or forbidden" }, 404);
  return c.json({ message: "Deleted" });
});

export default r;
