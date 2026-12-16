
const { z } = require('zod');

const {
  registerCustomer,
  loginUser,
} = require('../services/auth.service');

const registerSchema = z.object({
  name: z.string().min(2).max(150),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(8).max(72),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

async function register(req, res) {
  try {
    const data = registerSchema.parse(req.body);
    const result = await registerCustomer(data);

    return res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: result,
    });
  } catch (error) {
    const status = error.name === 'ZodError'
      ? 400
      : error.message === 'Email already registered'
        ? 409
        : 400;

    return res.status(status).json({
      success: false,
      message: error.name === 'ZodError'
        ? 'Invalid registration details'
        : error.message,
    });
  }
}

async function customerLogin(req, res) {
  try {
    const data = loginSchema.parse(req.body);

    const result = await loginUser(
      data.email,
      data.password,
      'CUSTOMER'
    );

    return res.json({
      success: true,
      message: 'Customer login successful',
      data: result,
    });
  } catch (error) {
    const status = error.name === 'ZodError' ? 400 : 401;

    return res.status(status).json({
      success: false,
      message: error.name === 'ZodError'
        ? 'Invalid login details'
        : error.message,
    });
  }
}

async function adminLogin(req, res) {
  try {
    const data = loginSchema.parse(req.body);

    const result = await loginUser(
      data.email,
      data.password,
      'ADMIN'
    );

    return res.json({
      success: true,
      message: 'Admin login successful',
      data: result,
    });
  } catch (error) {
    const status = error.name === 'ZodError' ? 400 : 401;

    return res.status(status).json({
      success: false,
      message: error.name === 'ZodError'
        ? 'Invalid login details'
        : error.message,
    });
  }
}

module.exports = {
  register,
  customerLogin,
  adminLogin,
};
