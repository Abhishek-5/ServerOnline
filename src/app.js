
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const authRoutes = require('./routes/auth.routes');

const app = express();

app.use(helmet());

app.use(cors({
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Nykaa Store API is running',
  });
});

app.use('/api/auth', authRoutes);

app.get('/api/health', async (req, res) => {
  try {
    const { prisma } = require('./config/database');

    const result = await prisma.$queryRaw`
      SELECT current_database() AS database
    `;

    res.json({
      success: true,
      database: result[0].database,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Database connection failed',
    });
  }
});

const categoryRoutes = require("./module/category/category.routes");
// app.use("/api/getcategory", categoryRoutes);


app.use("/api/categories", categoryRoutes);

const productRoutes = require("./module/product/product.routes");

const cartRoutes = require("./module/cart/cart.routes");

app.use("/api/cart", cartRoutes);

const addressRoutes = require("./module/address/address.routes");

app.use("/api/address", addressRoutes);

app.use("/api/products", productRoutes);

module.exports = app;
