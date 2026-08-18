// import { PrismaClient } from '@prisma/client'

import { Pool } from "pg";
import { config } from "./config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "generated/client";

// const prisma = new PrismaClient();

// export default prisma;

const DB_URL = config.DATABASE_URL;

const pool = new Pool({
    connectionString: DB_URL
})

const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({
    adapter
})

export default prisma