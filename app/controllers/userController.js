const User = require("../models/User");
const Role = require("../models/Roles");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const sendMail = require("../utils/sendMail");

class UserController {

    async getAllUsers(req, res) {

        try {

            const users = await User.find()
                .populate("role")
                .sort({ createdAt: -1 });

            return res.status(200).json({
                status: true,
                total: users.length,
                data: users
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }
    
    // Super Admin Create Admin & User
  
    async createUser(req, res) {

        try {

            const { name, email, role } = req.body;

            if (!name || !email || !role) {
                return res.status(400).json({
                    status: false,
                    message: "All fields are required"
                });
            }

            const existUser = await User.findOne({ email });

            if (existUser) {
                return res.status(400).json({
                    status: false,
                    message: "User already exists"
                });
            }

            const roleData = await Role.findOne({ roleName: role });

            if (!roleData) {
                return res.status(404).json({
                    status: false,
                    message: "Role not found"
                });
            }

            // Admin cannot create Admin
            if (
                req.user.role === "Admin" &&
                roleData.roleName === "Admin"
            ) {

                return res.status(403).json({
                    status: false,
                    message: "Access Denied"
                });

            }

            const password = crypto.randomBytes(4).toString("hex");
            const hashPassword = await bcrypt.hash(password, 10);

            const user = await User.create({

                name,
                email,
                password: hashPassword,
                role: roleData._id

            });
            

            await sendMail(
                email,
                "Account Created",
                `
                <h2>Welcome ${name}</h2>

                <p>Your account has been created successfully.</p>

                <p><b>Email :</b> ${email}</p>

                <p><b>Password :</b> ${password}</p>

                <p><b>Role :</b> ${roleData.roleName}</p>
                `
            );

            return res.status(201).json({
                status: true,
                message: "User created successfully",
                data: user
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // User Details
    async viewDetails(req, res) {

        try {

            const user = await User.findById(req.params.id)
                .populate("role");

            if (!user) {

                return res.status(404).json({
                    status: false,
                    message: "User not found"
                });

            }

            return res.status(200).json({
                status: true,
                data: user
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Update User
    async update(req, res) {

        try {

            const { name, email, role } = req.body;

            const user = await User.findById(req.params.id);

            if (!user) {

                return res.status(404).json({
                    status: false,
                    message: "User not found"
                });

            }

            const roleData = await Role.findOne({ roleName: role });

            if (
                req.user.role === "Admin" &&
                roleData.roleName === "Admin"
            ) {

                return res.status(403).json({
                    status: false,
                    message: "Access Denied"
                });

            }

            user.name = name || user.name;
            user.email = email || user.email;
            user.role = roleData._id;

            await user.save();

            return res.status(200).json({
                status: true,
                message: "User updated successfully",
                data: user
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Activate / Deactivate User
    async changeStatus(req, res) {

        try {

            const user = await User.findById(req.params.id);

            if (!user) {

                return res.status(404).json({
                    status: false,
                    message: "User not found"
                });

            }

            user.status = !user.status;

            await user.save();

            return res.status(200).json({
                status: true,
                message: `User ${user.status ? "Activated" : "Deactivated"} Successfully`,
                data: user
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Delete User
    async destroy(req, res) {

        try {

            const user = await User.findById(req.params.id);

            if (!user) {

                return res.status(404).json({
                    status: false,
                    message: "User not found"
                });

            }

            await User.findByIdAndDelete(req.params.id);

            return res.status(200).json({
                status: true,
                message: "User deleted successfully"
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

}

module.exports = new UserController();