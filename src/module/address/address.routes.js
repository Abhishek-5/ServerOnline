const express = require("express");
const router = express.Router();

const addressController = require("./address.controller");
const { verifyToken } = require("../../middleware/auth.middleware");

router.post(
    "/addaddress",
    verifyToken,
    addressController.createAddress
);

module.exports = router;