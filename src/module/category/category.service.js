const { prisma } = require('../../config/database');

const createCategory = async (data) => {
    const { name, description, image } = data;

    const slug = name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const existingCategory = await prisma.categories.findUnique({
        where: {
            slug
        }
    });

    if (existingCategory) {
        const error = new Error("Category already exists");
        error.statusCode = 409;
        throw error;
        // new Error("Category already exists");
    }

    const category = await prisma.categories.create({
        data: {
            name,
            slug,
            description,
            image
        }
    });

    return category;
};

const getCategories = async () => {
    const categories = await prisma.categories.findMany({
        orderBy: {
            created_at: "desc"
        }
    });

    return categories;
};

module.exports = {
    createCategory,
    getCategories
};