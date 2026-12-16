const addressService = require("./address.service");

const createAddress = async (req, res) => {
    try {
        const user_id = req.user.id;

        const address = await addressService.createAddress(
            user_id,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: "Address added successfully",
            data: address
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createAddress
};