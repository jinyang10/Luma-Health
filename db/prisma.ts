import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@/lib/generated/prisma/client";


const connectionString = `${process.env.DATABASE_URL}`;

//create instance of Neon adapter
const adapter = new PrismaNeon({connectionString});

//single global instance of my prisma client
export const prisma = new PrismaClient({adapter});