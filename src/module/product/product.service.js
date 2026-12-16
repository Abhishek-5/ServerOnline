const prisma = require("../../config/database");

const createProduct = async (data) => {
    const {
        name,
        brand,
        sku,
        description,
        price,
        mrp,
        stock,
        images,
        is_featured,
        category_id
    } = data;

    // Generate slug
    const slug = name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    // Check existing SKU
    const existingProduct = await prisma.products.findFirst({
        where: {
            OR: [
                { sku },
                { slug }
            ]
        }
    });

    if (existingProduct) {
        throw new Error("Product SKU or slug already exists");
    }

    // Check category
    const category = await prisma.categories.findUnique({
        where: {
            id: category_id
        }
    });

    if (!category) {
        throw new Error("Category not found");
    }

    // Create product
    const product = await prisma.products.create({
        data: {
            name,
            slug,
            brand,
            sku,
            description,
            price,
            mrp,
            stock: stock ?? 0,
            images: images ?? [],
            is_featured: is_featured ?? false,
            category_id
        },
        include: {
            categories: true
        }
    });

    return product;
};

module.exports = {
    createProduct
};