const RoleCheckEjs = (...roles) => {

    return (req, res, next) => {

        try {

            if (!req.user) {
                return res.redirect("/login");
            }

            if (!roles.includes(req.user.role)) {
                return res.redirect("/login");
            }

            next();

        } catch (error) {

            return res.redirect("/login");

        }

    };

};

module.exports = RoleCheckEjs;