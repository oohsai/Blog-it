import { sign } from "hono/jwt";

const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;

export const createToken = (id: number, secret: string) =>
  sign({ id, exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS }, secret);
