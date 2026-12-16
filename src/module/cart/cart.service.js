const prisma = require("../../config/database");

const addToCart = async (user_id, data) => {
    const { product_id, quantity } = data;

    // Check product
    const product = await prisma.products.findUnique({
        where: {
            id: product_id
        }
    });

    if (!product || !product.is_active) {
        throw new Error("Product not found or inactive");
    }

    // Check existing cart item
    const existingItem = await prisma.cart_items.findUnique({
        where: {
            user_id_product_id: {
                user_id,
                product_id
            }
        }
    });

    const newQuantity = existingItem
        ? existingItem.quantity + quantity
        : quantity;

    if (newQuantity > product.stock) {
        throw new Error("Requested quantity exceeds available stock");
    }

    // Add or update cart item
    const cartItem = await prisma.cart_items.upsert({
        where: {
            user_id_product_id: {
                user_id,
                product_id
            }
        },
        update: {
            quantity: newQuantity
        },
        create: {
            user_id,
            product_id,
            quantity
        }
    });

    return cartItem;
};

module.exports = {
    addToCart
};