
require('dotenv').config();

const app = require('./src/app');
const { connectDatabase, prisma } = require('./src/config/database');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    console.log('Starting Nykaa backend...');

    await connectDatabase();

    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log('================================');
      console.log('NYKAA BACKEND STARTED');
      console.log(`Server: http://localhost:${PORT}`);
      console.log('================================');
    });

    server.on('error', (error) => {
      console.error('Server error:', error);
    });

  } catch (error) {
    console.error('Startup error:', error);

    await prisma.$disconnect();
    process.exit(1);
  }
}

startServer();
