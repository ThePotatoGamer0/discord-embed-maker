// scripts/seed.ts
import { PrismaClient } from '../src/generated/prisma';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import "dotenv/config";

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.embed.upsert({
    where: { key: 'test' },
    update: {},
    create: {
      key: 'test',
      config: JSON.stringify({
        title: "Working on CachyOS!",
        description: "This embed was generated from the SQLite DB.",
        color: "#ff0000",
        redirect_url: "https://potatogamer.uk"
      })
    }
  });
  console.log("✅ Seed complete: Visit http://localhost:3000/test");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });