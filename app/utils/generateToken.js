const jwt = require("jsonwebtoken");

const generateToken = (user) => {

    return jwt.sign(
        {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role.roleName
        },
        process.env.JWT_SECRET || "secret",
        {
            expiresIn: "1d"
        }
    );

};

module.exports = generateToken;