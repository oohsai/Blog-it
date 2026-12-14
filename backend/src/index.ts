import { Hono } from "hono";
import { cors } from "hono/cors";
import type { Bindings } from "./lib/env";
import { blogRouter } from "./routes/blog";
import { userRouter } from "./routes/user";

const app = new Hono<{ Bindings: Bindings }>();

app.use("*", cors());

app.route("/api/v1/user", userRouter);
app.route("/api/v1/blog", blogRouter);

app.notFound((c) => c.json({ message: "Not found" }, 404));

app.onError((error, c) => {
  console.error(error);
  return c.json({ message: "Internal server error" }, 500);
});

export default app;
