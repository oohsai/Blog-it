import { describe, expect, test } from "bun:test";
import { sign } from "hono/jwt";
import app from "../src/index";
import { hashPassword, verifyPassword } from "../src/lib/password";

const env = {
  DATABASE_URL: "prisma://accelerate.prisma-data.net/?api_key=test",
  JWT_SECRET: "test-secret",
};

const post = (path: string, body: unknown) =>
  app.request(path, { method: "POST", body: JSON.stringify(body) }, env);

describe("passwords", () => {
  test("verifies a hashed password", async () => {
    const stored = await hashPassword("secret123");
    expect(stored).not.toContain("secret123");
    expect(await verifyPassword("secret123", stored)).toBe(true);
    expect(await verifyPassword("wrong123", stored)).toBe(false);
  });

  test("accepts a legacy plaintext password", async () => {
    expect(await verifyPassword("secret123", "secret123")).toBe(true);
    expect(await verifyPassword("wrong123", "secret123")).toBe(false);
  });
});

describe("validation and auth", () => {
  test("rejects signin without an email", async () => {
    const res = await post("/api/v1/user/signin", { password: "secret123" });
    expect(res.status).toBe(400);
  });

  test("rejects blog requests without a token", async () => {
    const res = await app.request("/api/v1/blog/bulk", {}, env);
    expect(res.status).toBe(401);
  });

  test("rejects a token without expiry", async () => {
    const token = await sign({ id: 1 }, env.JWT_SECRET);
    const res = await app.request(
      "/api/v1/blog/bulk",
      { headers: { Authorization: token } },
      env
    );
    expect(res.status).toBe(401);
  });
});
