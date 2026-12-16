
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  log: ['error', 'warn'],
});

async function connectDatabase() {
  try {
    await prisma.$connect();

    const result = await prisma.$queryRaw`
      SELECT current_database() AS database
    `;

    console.log('PostgreSQL connected successfully!');
    console.log('Database:', result[0].database);

  } catch (error) {
    console.error('Database connection failed:', error.message);
    throw error;
  }
}

module.exports = prisma;
module.exports.prisma = prisma;
module.exports.connectDatabase = connectDatabase;
