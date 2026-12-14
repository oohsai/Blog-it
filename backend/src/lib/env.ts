import { PrismaClient } from "@prisma/client/edge";
import { withAccelerate } from "@prisma/extension-accelerate";

export type Bindings = {
  DATABASE_URL: string;
  JWT_SECRET: string;
};

export const getPrisma = (datasourceUrl: string) =>
  new PrismaClient({ datasourceUrl }).$extends(withAccelerate());
