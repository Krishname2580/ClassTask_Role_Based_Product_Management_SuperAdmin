const Product = require("../models/Product");
const Category = require("../models/Category");

class ProductController {

    // Product List
    async getList(req, res) {

        try {

            const products = await Product.find()
                .populate("category", "name")
                .populate("subcategory", "name")
                .sort({ createdAt: -1 });

            return res.status(200).json({
                status: true,
                total: products.length,
                data: products
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Create Product
    async createProduct(req, res) {

        try {

            const { name, price, category, subcategory } = req.body;

            if (!name || !price || !category || !subcategory) {

                return res.status(400).json({
                    status: false,
                    message: "All fields are required"
                });

            }

            const categoryData = await Category.findById(category);

            if (!categoryData || categoryData.type !== "category") {

                return res.status(404).json({
                    status: false,
                    message: "Category not found"
                });

            }

            const subCategoryData = await Category.findById(subcategory);

            if (!subCategoryData || subCategoryData.type !== "subcategory") {

                return res.status(404).json({
                    status: false,
                    message: "Subcategory not found"
                });

            }

            if (String(subCategoryData.parent) !== String(category)) {

                return res.status(400).json({
                    status: false,
                    message: "Subcategory does not belong to the selected category"
                });

            }

            const product = await Product.create({

                name,
                price,
                category,
                subcategory

            });

            return res.status(201).json({
                status: true,
                message: "Product created successfully",
                data: product
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Product Details
    async showProduct(req, res) {

        try {

            const product = await Product.findById(req.params.id)
                .populate("category", "name")
                .populate("subcategory", "name");

            if (!product) {

                return res.status(404).json({
                    status: false,
                    message: "Product not found"
                });

            }

            return res.status(200).json({
                status: true,
                data: product
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Update Product
    async updateProduct(req, res) {

        try {

            const { name, price, category, subcategory } = req.body;

            const product = await Product.findById(req.params.id);

            if (!product) {

                return res.status(404).json({
                    status: false,
                    message: "Product not found"
                });

            }

            if (category) {

                const categoryData = await Category.findById(category);

                if (!categoryData || categoryData.type !== "category") {

                    return res.status(404).json({
                        status: false,
                        message: "Category not found"
                    });

                }

                product.category = category;

            }

            if (subcategory) {

                const subCategoryData = await Category.findById(subcategory);

                if (!subCategoryData || subCategoryData.type !== "subcategory") {

                    return res.status(404).json({
                        status: false,
                        message: "Subcategory not found"
                    });

                }

                product.subcategory = subcategory;

            }

            product.name = name || product.name;
            product.price = price || product.price;

            await product.save();

            return res.status(200).json({
                status: true,
                message: "Product updated successfully",
                data: product
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

    // Delete Product
    async delete(req, res) {

        try {

            const product = await Product.findById(req.params.id);

            if (!product) {

                return res.status(404).json({
                    status: false,
                    message: "Product not found"
                });

            }

            await Product.findByIdAndDelete(req.params.id);

            return res.status(200).json({
                status: true,
                message: "Product deleted successfully"
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }

    }

}

module.exports = new ProductController();