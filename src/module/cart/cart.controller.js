const cartService = require("./cart.service");

const addToCart = async (req, res) => {
    try {
        const user_id = req.user.id;

        const cartItem = await cartService.addToCart(
            user_id,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: "Product added to cart successfully",
            data: cartItem
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addToCart
};