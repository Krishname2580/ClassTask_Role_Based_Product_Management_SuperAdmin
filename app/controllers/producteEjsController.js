const User = require("../models/User");
const Category = require("../models/Category");
const Product = require("../models/Product");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

class ProjectEjsController {

    // Login Page
    async loginPage(req, res) {
        try {

            return res.render("auth/login", {
                title: "Login"
            });

        } catch (error) {

            return res.send(error.message);

        }
    }

    async loginEjs(req, res) {

        try {


const { email, password } = req.body;


const user = await User.findOne({ email }).populate("role");


if (!user) {
    return res.render("auth/login", {
        title: "Login",
        error: "User not found"
    });
}

const isMatch = await bcrypt.compare(password, user.password);


if (!isMatch) {
    return res.render("auth/login", {
        title: "Login",
        error: "Invalid Password"
    });
}


const token = generateToken(user);


res.cookie("token", token, {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
});


return res.redirect("/auth/dashboard");
        } catch (error) {

            return res.render("auth/login", {
                title: "Login",
                error: error.message
            });

        }
    }

    // Dashboard
    async dashboardEjs(req, res) {

        try {

            const totalUsers = await User.countDocuments();

            const totalCategories = await Category.countDocuments({
                type: "category"
            });

            const totalSubCategories = await Category.countDocuments({
                type: "subcategory"
            });

            const totalProducts = await Product.countDocuments();

            const categoryWiseProducts = await Product.aggregate([

                {
                    $lookup: {
                        from: "categories",
                        localField: "category",
                        foreignField: "_id",
                        as: "category"
                    }
                },
                {
                    $unwind: "$category"
                },
                {
                    $group: {
                        _id: "$category.name",
                        totalProducts: {
                            $sum: 1
                        }
                    }
                }

            ]);

            const subCategoryWiseProducts = await Product.aggregate([

                {
                    $lookup: {
                        from: "categories",
                        localField: "subcategory",
                        foreignField: "_id",
                        as: "subcategory"
                    }
                },
                {
                    $unwind: "$subcategory"
                },
                {
                    $group: {
                        _id: "$subcategory.name",
                        totalProducts: {
                            $sum: 1
                        }
                    }
                }

            ]);

            return res.render("dashboard/index", {

                title: "Dashboard",

                totalUsers,
                totalCategories,
                totalSubCategories,
                totalProducts,

                categoryWiseProducts,
                subCategoryWiseProducts

            });

        } catch (error) {

            return res.send(error.message);

        }

    }

    // User List
    async users(req, res) {

        try {

            const users = await User.find()
                .populate("role")
                .sort({ createdAt: -1 });

            return res.render("users/index", {

                title: "Users",
                users

            });

        } catch (error) {

            return res.send(error.message);

        }

    }

    // Category List
    async categories(req, res) {

        try {

            const categories = await Category.aggregate([

                {
                    $match: {
                        type: "category"
                    }
                },

                {
                    $lookup: {
                        from: "categories",
                        localField: "_id",
                        foreignField: "parent",
                        as: "subcategories"
                    }
                }

            ]);

            return res.render("categories/index", {

                title: "Categories",
                categories

            });

        } catch (error) {

            return res.send(error.message);

        }

    }

    // Subcategory List
    async subCategories(req, res) {

        try {

            const subCategories = await Category.find({
                type: "subcategory"
            }).populate("parent");

            return res.render("subcategories/index", {

                title: "Subcategories",
                subCategories

            });

        } catch (error) {

            return res.send(error.message);

        }

    }

    // Product List
    async products(req, res) {

        try {

            const products = await Product.find()
                .populate("category")
                .populate("subcategory");

            return res.render("products/index", {

                title: "Products",
                products

            });

        } catch (error) {

            return res.send(error.message);

        }

    }

    // Add User Page
    async addUser(req, res) {

        try {

            const Role = require("../models/Role");

            const roles = await Role.find();

            return res.render("users/create", {

                title: "Add User",
                roles

            });

        } catch (error) {

            return res.send(error.message);

        }

    }

    // Add Category Page
    async addCategory(req, res) {

        return res.render("categories/create", {

            title: "Add Category"

        });

    }

    // Add Subcategory Page
    async addSubCategory(req, res) {

        try {

            const categories = await Category.find({
                type: "category"
            });

            return res.render("subcategories/create", {

                title: "Add Subcategory",
                categories

            });

        } catch (error) {

            return res.send(error.message);

        }

    }

    // Add Product Page
    async addProduct(req, res) {

        try {

            const categories = await Category.find({
                type: "category"
            });

            const subCategories = await Category.find({
                type: "subcategory"
            });

            return res.render("products/create", {

                title: "Add Product",

                categories,
                subCategories

            });

        } catch (error) {

            return res.send(error.message);

        }

    }

}

module.exports = new ProjectEjsController();