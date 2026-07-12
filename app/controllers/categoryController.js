const Category = require("../models/Category");

class CategoryController {

    // Category List with Subcategories
    async getCategoryList(req, res) {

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

            return res.status(200).json({
                status: true,
                total: categories.length,
                data: categories
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Create Category
    async createCategory(req, res) {

        try {

            const { name } = req.body;

            if (!name) {
                return res.status(400).json({
                    status: false,
                    message: "Category name is required"
                });
            }

            const exist = await Category.findOne({
                name,
                type: "category"
            });

            if (exist) {
                return res.status(400).json({
                    status: false,
                    message: "Category already exists"
                });
            }

            const category = await Category.create({

                name,
                type: "category",
                parent: null

            });

            return res.status(201).json({
                status: true,
                message: "Category created successfully",
                data: category
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }
    // Create Subcategory
    async createSubCategory(req, res) {

        try {

            const { name, parent } = req.body;

            if (!name || !parent) {

                return res.status(400).json({
                    status: false,
                    message: "Subcategory name and parent category are required"
                });

            }

            const category = await Category.findById(parent);

            if (!category || category.type !== "category") {

                return res.status(404).json({
                    status: false,
                    message: "Parent category not found"
                });

            }

            const exist = await Category.findOne({
                name,
                type: "subcategory",
                parent
            });

            if (exist) {

                return res.status(400).json({
                    status: false,
                    message: "Subcategory already exists"
                });

            }

            const subCategory = await Category.create({

                name,
                type: "subcategory",
                parent

            });

            return res.status(201).json({
                status: true,
                message: "Subcategory created successfully",
                data: subCategory
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Show Category
    async showCategory(req, res) {

        try {

            const category = await Category.findById(req.params.id);

            if (!category) {

                return res.status(404).json({
                    status: false,
                    message: "Category not found"
                });

            }

            return res.status(200).json({
                status: true,
                data: category
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Update Category
    async update(req, res) {

        try {

            const { name } = req.body;

            const category = await Category.findById(req.params.id);

            if (!category) {

                return res.status(404).json({
                    status: false,
                    message: "Category not found"
                });

            }

            category.name = name || category.name;

            await category.save();

            return res.status(200).json({
                status: true,
                message: "Category updated successfully",
                data: category
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Delete Category
    async destroy(req, res) {

        try {

            const category = await Category.findById(req.params.id);

            if (!category) {

                return res.status(404).json({
                    status: false,
                    message: "Category not found"
                });

            }

            await Category.deleteMany({
                $or: [
                    { _id: req.params.id },
                    { parent: req.params.id }
                ]
            });

            return res.status(200).json({
                status: true,
                message: "Category deleted successfully"
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

}

module.exports = new CategoryController();