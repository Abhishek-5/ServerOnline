const categoryService = require("./category.service");

const createCategory = async (req, res) => {
    try {
        const category = await categoryService.createCategory(req.body);

        return res.status(201).json({
            success: true,
            message: "Category created successfully",
            data: category
        });

    } catch (error) {
        if (error.statusCode) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message
            })
        }
        else {
            console.log("this is error", error);
            return res.status(400).json({
                success: false,
                message: error.message
        });
    }
    }
};

const getCategories = async (req, res) => {
    try {
        const categories = await categoryService.getCategories();

        return res.status(200).json({
            success: true,
            message: "Categories fetched successfully",
            data: categories
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createCategory,
    getCategories
};