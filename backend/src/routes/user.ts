import { Hono } from "hono";
import { signinInput, signUpInput } from "@tested-demo/honoapp";
import { getPrisma, type Bindings } from "../lib/env";
import { hashPassword, isHashed, verifyPassword } from "../lib/password";
import { createToken } from "../lib/token";

export const userRouter = new Hono<{ Bindings: Bindings }>();

userRouter.post("/signup", async (c) => {
  const body = await c.req.json().catch(() => null);
  const input = signUpInput.safeParse(body);
  if (!input.success) {
    return c.json({ message: "Inputs are invalid" }, 400);
  }

  const prisma = getPrisma(c.env.DATABASE_URL);
  const { username, password, name } = input.data;
  const existing = await prisma.user.findUnique({
    where: { email: username },
    select: { id: true },
  });
  if (existing) {
    return c.json({ message: "Email is already registered" }, 409);
  }

  const user = await prisma.user.create({
    data: { email: username, password: await hashPassword(password), name },
  });
  return c.text(await createToken(user.id, c.env.JWT_SECRET));
});

userRouter.post("/signin", async (c) => {
  const body = await c.req.json().catch(() => null);
  const input = signinInput.safeParse(body);
  if (!input.success) {
    return c.json({ message: "Inputs are invalid" }, 400);
  }

  const prisma = getPrisma(c.env.DATABASE_URL);
  const { username, password } = input.data;
  const user = await prisma.user.findUnique({ where: { email: username } });
  if (!user || !(await verifyPassword(password, user.password))) {
    return c.json({ message: "Invalid email or password" }, 403);
  }

  if (!isHashed(user.password)) {
    await prisma.user.update({
      where: { id: user.id },
      data: { password: await hashPassword(password) },
    });
  }
  return c.text(await createToken(user.id, c.env.JWT_SECRET));
});
