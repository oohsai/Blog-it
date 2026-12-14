import { Hono } from "hono";
import { verify } from "hono/jwt";
import { createBlogInput, updateBlogInput } from "@tested-demo/honoapp";
import { getPrisma, type Bindings } from "../lib/env";

const PAGE_SIZE = 10;

const blogFields = {
  id: true,
  title: true,
  content: true,
  createdAt: true,
  authorId: true,
  author: { select: { name: true } },
} as const;

export const blogRouter = new Hono<{
  Bindings: Bindings;
  Variables: { userId: number };
}>();

blogRouter.use("/*", async (c, next) => {
  const token = (c.req.header("authorization") ?? "").replace(/^Bearer /, "");
  const payload = await verify(token, c.env.JWT_SECRET, "HS256").catch(() => null);
  // Tokens without exp predate expiry and are no longer accepted.
  if (!payload || typeof payload.id !== "number" || !payload.exp) {
    return c.json({ message: "Please sign in" }, 401);
  }
  c.set("userId", payload.id);
  await next();
});

blogRouter.post("/", async (c) => {
  const input = createBlogInput.safeParse(await c.req.json().catch(() => null));
  if (!input.success || !input.data.title.trim()) {
    return c.json({ message: "Inputs are invalid" }, 400);
  }
  const blog = await getPrisma(c.env.DATABASE_URL).blog.create({
    data: {
      title: input.data.title,
      content: input.data.content,
      authorId: c.get("userId"),
    },
  });
  return c.json({ id: blog.id });
});

blogRouter.put("/", async (c) => {
  const input = updateBlogInput.safeParse(await c.req.json().catch(() => null));
  if (!input.success || !input.data.title.trim()) {
    return c.json({ message: "Inputs are invalid" }, 400);
  }
  const { id, title, content } = input.data;
  const { count } = await getPrisma(c.env.DATABASE_URL).blog.updateMany({
    where: { id, authorId: c.get("userId") },
    data: { title, content },
  });
  if (count === 0) {
    return c.json({ message: "Post not found" }, 404);
  }
  return c.json({ id });
});

blogRouter.get("/bulk", async (c) => {
  const page = Math.max(1, Math.trunc(Number(c.req.query("page"))) || 1);
  const prisma = getPrisma(c.env.DATABASE_URL);
  const [totalCount, blogs] = await Promise.all([
    prisma.blog.count(),
    prisma.blog.findMany({
      select: blogFields,
      orderBy: { id: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);
  return c.json({
    blogs,
    totalCount,
    totalPages: Math.ceil(totalCount / PAGE_SIZE),
  });
});

blogRouter.get("/:id", async (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isInteger(id) || id < 1) {
    return c.json({ message: "Post not found" }, 404);
  }
  const blog = await getPrisma(c.env.DATABASE_URL).blog.findUnique({
    where: { id },
    select: blogFields,
  });
  if (!blog) {
    return c.json({ message: "Post not found" }, 404);
  }
  return c.json({ blog });
});
