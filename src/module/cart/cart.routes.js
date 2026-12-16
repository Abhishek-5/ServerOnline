const express = require("express");
const router = express.Router();

const cartController = require("./cart.controller");
const { verifyToken } = require("../../middleware/auth.middleware");

router.post(
    "/addtocart",
    verifyToken,
    cartController.addToCart
);

module.exports = router;