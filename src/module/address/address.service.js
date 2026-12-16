const prisma = require("../../config/database");

const createAddress = async (user_id, data) => {
    const {
        full_name,
        phone,
        address_line,
        city,
        state,
        pincode,
        is_default
    } = data;

    // If new address is default, remove previous default
    if (is_default) {
        await prisma.addresses.updateMany({
            where: {
                user_id,
                is_default: true
            },
            data: {
                is_default: false
            }
        });
    }

    // Create address
    const address = await prisma.addresses.create({
        data: {
            user_id,
            full_name,
            phone,
            address_line,
            city,
            state,
            pincode,
            is_default: is_default ?? false
        }
    });

    return address;
};

module.exports = {
    createAddress
};