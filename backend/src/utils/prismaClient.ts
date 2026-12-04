import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { __prod__ } from "./constants";

// import { env } from '~/env/server.mjs'

declare global {
  // eslint-disable-next-line no-var, vars-on-top
  var prisma: PrismaClient | undefined;
}

const createClient = () =>
  new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

export const dbClient = global.prisma || createClient();

if (!__prod__) {
  global.prisma = dbClient;
}
