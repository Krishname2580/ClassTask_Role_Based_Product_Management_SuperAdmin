const User = require("../models/User");
const Role = require("../models/Roles");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const generateToken = require("../utils/generateToken")
const sendMail = require("../utils/sendMail");

class AuthController {

    async createSuperAdmin(req, res) {

        try {

            const existUser = await User.findOne({
                email: "superadmin12@gmail.com"
            });

            if (existUser) {
                return res.status(400).json({
                    status: false,
                    message: "Super Admin already exists"
                });
            }

            let role = await Role.findOne({
                roleName: "Super Admin"
            });

            if (!role) {

                role = await Role.create({
                    roleName: "Super Admin"
                });

            }

            const password = "SuperAdmin@123";

            const hashPassword = await bcrypt.hash(password, 10);

            const user = await User.create({

                name: "Super Admin",
                email: "superadmin12@gmail.com",
                password: hashPassword,
                role: role._id,
                status: true

            });

            return res.status(201).json({
                status: true,
                message: "Super Admin created successfully",
                login: {
                    email: user.email,
                    password: password
                }
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    async login(req, res) {

        try {

            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({
                    status: false,
                    message: "All fields are required"
                });
            }

            const user = await User.findOne({ email }).populate("role");

            if (!user) {
                return res.status(404).json({
                    status: false,
                    message: "User not found"
                });
            }

            if (!user.status) {
                return res.status(400).json({
                    status: false,
                    message: "User account is inactive"
                });
            }

            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch) {
                return res.status(400).json({
                    status: false,
                    message: "Invalid password"
                });
            }

            const token = generateToken({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            });

            return res.status(200).json({
                status: true,
                message: "Login Successfully",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role.roleName
                },
                token
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }


    // Logout
    async logout(req, res) {

        try {

            return res.status(200).json({
                status: true,
                message: "Logout Successfully"
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

}

module.exports = new AuthController();