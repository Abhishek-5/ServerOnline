const express = require("express");
const router = express.Router();

const productController = require("./product.controller");
const { verifyToken } = require("../../middleware/auth.middleware");

router.post(
    "/createproduct",
    verifyToken,
    productController.createProduct
);

module.exports = router;