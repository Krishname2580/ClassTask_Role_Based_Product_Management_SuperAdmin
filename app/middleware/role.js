const RoleCheck = (...roles) => {

    return async (req, res, next) => {

        console.log("Allowed Roles:", roles);
        console.log("User Role:", req.user.role);
        try {

            if (!req.user) {
                return res.status(401).json({
                    status: false,
                    message: "Unauthorized"
                });
            }

            if (!roles.includes(req.user.role)) {
                return res.status(403).json({
                    status: false,
                    message: "Access Denied"
                });
            }

            next();

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    };

};

module.exports = RoleCheck;