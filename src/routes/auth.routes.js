
const express = require('express');

const {
  register,
  customerLogin,
  adminLogin,
} = require('../controllers/auth.controller');

const {
  authenticate,
  requireAdmin,
} = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/register', register);

router.post('/login', customerLogin);

router.post('/admin/login', adminLogin);

router.get('/admin/check', authenticate, requireAdmin, (req, res) => {
  res.json({
    success: true,
    message: 'Admin authentication verified',
    user: req.user,
  });
});

module.exports = router;
