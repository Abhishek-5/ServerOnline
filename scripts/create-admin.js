
require('dotenv').config();

const bcrypt = require('bcryptjs');
const { prisma } = require('../src/config/database');

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || 'Store Admin';

  if (!email || !password || password.length < 12) {
    throw new Error(
      'Set ADMIN_EMAIL and ADMIN_PASSWORD (minimum 12 characters) in .env'
    );
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const existing = await prisma.users.findUnique({
    where: { email: email.toLowerCase().trim() },
  });

  if (existing && existing.role !== 'ADMIN') {
    throw new Error(
      'This email already belongs to a customer. Use a separate admin email.'
    );
  }

  if (existing) {
    await prisma.users.update({
      where: { email: email.toLowerCase().trim() },
      data: {
        name,
        password: hashedPassword,
        is_active: true,
      },
    });
  } else {
    await prisma.users.create({
      data: {
        name,
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        role: 'ADMIN',
        is_active: true,
      },
    });
  }

  console.log('Admin account created/updated successfully');
  console.log('Admin email:', email);
}

createAdmin()
  .catch((error) => {
    console.error('Admin creation failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
