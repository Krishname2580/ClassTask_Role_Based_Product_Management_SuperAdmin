const express = require("express");
const router = express.Router();

const ProductController = require("../controllers/productController");

const AuthCheck = require("../middleware/auth");
const RoleCheck = require("../middleware/role");

// Product List
router.get("/getList",AuthCheck,RoleCheck("Super Admin", "User"),ProductController.getList);
router.post("/create-product",AuthCheck,RoleCheck("Super Admin", "User"),ProductController.createProduct);
router.get("/showProduct/:id",AuthCheck,RoleCheck("Super Admin", "User"),ProductController.showProduct);
router.put("/update-product/:id",AuthCheck,RoleCheck("Super Admin", "User"),ProductController.updateProduct);
router.delete("/delete-product/:id",AuthCheck,RoleCheck("Super Admin", "User"),ProductController.delete);

module.exports = router;