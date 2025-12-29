import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { PrismaClient } from '../src/generated/prisma/client';

// Local Postgres connection
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({
  adapter: new PrismaPg(pool),
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  // Dummy Users
  await prisma.user.createMany({
    data: [
      {
        name: "John Doe",
        email: "john@example.com",
        role: "Admin",
        status: "Active",
        subscription: "Pro",
        joinedDate: new Date(),
        lastActive: "2024-12-10",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
        isVerified: true,
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        role: "User",
        status: "Suspended",
        subscription: "Free",
        joinedDate: new Date(),
        lastActive: "2024-11-01",
        avatar: "https://randomuser.me/api/portraits/women/2.jpg",
        isVerified: false,
      },
    ],
  });

  console.log('Dummy users inserted!');
}

main()
  .then(() => prisma.$disconnect())
  .catch((err) => {
    console.error(err);
    prisma.$disconnect();
  });
