import { PrismaClient } from '@prisma/client';

// Neon-optimized Prisma Client configuration
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
  // Add connection timeout for Neon (handles cold starts)
  __internal: {
    engine: {
      connectionTimeout: 60000, // 60 seconds for Neon wake-up
    },
  },
} as any);

export const connectDatabase = async (): Promise<void> => {
  const maxRetries = 3;
  let retries = 0;

  while (retries < maxRetries) {
    try {
      console.log(`Connecting to Neon database... (attempt ${retries + 1}/${maxRetries})`);
      await prisma.$connect();
      console.log('PostgreSQL (Neon) connected successfully via Prisma');
      console.log('Connection pooling enabled for optimal Neon performance');
      return;
    } catch (error) {
      retries++;
      console.error(`PostgreSQL connection error (attempt ${retries}/${maxRetries}):`, error);
      
      if (retries < maxRetries) {
        console.log('Retrying in 5 seconds... (Neon database may be waking up from sleep)');
        await new Promise(resolve => setTimeout(resolve, 5000));
      } else {
        console.error('Failed to connect after multiple attempts. Please check:');
        console.error('1. Neon database is active (not paused) at console.neon.tech');
        console.error('2. DATABASE_URL in .env is correct');
        console.error('3. Network/firewall allows connection to Neon');
        process.exit(1);
      }
    }
  }
};

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

export { prisma };
