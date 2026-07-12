const Product = require("../models/Product");
const Category = require("../models/Category");

class DashboardController {

    async dashboard(req, res) {

        try {

            const totalProducts = await Product.countDocuments();

            const totalCategories = await Category.countDocuments({
                type: "category"
            });

            const totalSubCategories = await Category.countDocuments({
                type: "subcategory"
            });

            // Total products under each Category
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
                },

                {
                    $project: {
                        _id: 0,
                        category: "$_id",
                        totalProducts: 1
                    }
                }

            ]);

            // Total products under each Subcategory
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
                },

                {
                    $project: {
                        _id: 0,
                        subCategory: "$_id",
                        totalProducts: 1
                    }
                }

            ]);

            return res.status(200).json({

                status: true,

                data: {

                    totalProducts,
                    totalCategories,
                    totalSubCategories,
                    categoryWiseProducts,
                    subCategoryWiseProducts

                }

            });

        } catch (error) {

            return res.status(500).json({

                status: false,

                message: error.message

            });

        }

    }

}

module.exports = new DashboardController();