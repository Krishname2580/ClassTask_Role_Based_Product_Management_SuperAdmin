const jwt = require("jsonwebtoken");

const AuthCheckEjs = async (req, res, next) => {

    try {

        const token =
            req.cookies.token ||
            req.body.token ||
            req.query.token ||
            req.headers["x-access-token"] ||
            req.headers["authorization"];

        if (!token) {
            return res.redirect("/login");
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET || "secret"
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.redirect("/login");

    }

};

module.exports = AuthCheckEjs;