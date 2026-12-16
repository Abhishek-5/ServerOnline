const express = require("express");
const router = express.Router();

const categoryController = require("./category.controller");
const { verifyToken } = require("../../middleware/auth.middleware");

router.post("/createcategory", verifyToken, categoryController.createCategory);
router.get("/getcategory", categoryController.getCategories);

module.exports = router;