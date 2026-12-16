
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { prisma } = require('../config/database');

function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
  };
}

async function registerCustomer(data) {
  const email = data.email.toLowerCase().trim();

  const existing = await prisma.users.findUnique({
    where: { email },
  });

  if (existing) {
    throw new Error('Email already registered');
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const user = await prisma.users.create({
    data: {
      name: data.name.trim(),
      email,
      phone: data.phone || null,
      password: hashedPassword,
      role: 'CUSTOMER',
    },
  });

  return {
    user: publicUser(user),
    token: generateToken(user),
  };
}

async function loginUser(email, password, requiredRole) {
  const user = await prisma.users.findUnique({
    where: { email: email.toLowerCase().trim() },
  });

  if (!user) {
    throw new Error('Invalid email or password');
  }

  if (!user.is_active) {
    throw new Error('Account is disabled');
  }

  if (user.role !== requiredRole) {
    throw new Error('You are not authorized to login here');
  }

  const validPassword = await bcrypt.compare(
    password,
    user.password
  );

  if (!validPassword) {
    throw new Error('Invalid email or password');
  }

  return {
    user: publicUser(user),
    token: generateToken(user),
  };
}

module.exports = {
  registerCustomer,
  loginUser,
};
