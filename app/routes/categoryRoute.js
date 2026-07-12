const express = require("express");
const router = express.Router();

const CategoryController = require("../controllers/categoryController");

const AuthCheck = require("../middleware/auth");
const RoleCheck = require("../middleware/role");


router.get("/getCategoryList",AuthCheck,RoleCheck,CategoryController.getCategoryList);
router.post("/create-category",AuthCheck,RoleCheck("Super Admin", "Admin", "User"),CategoryController.createCategory);
router.post("/create-subcategory",AuthCheck,RoleCheck("Super Admin", "Admin", "User"),CategoryController.createSubCategory);
router.get("/showCategory/:id",AuthCheck,RoleCheck("Super Admin", "Admin", "User"),CategoryController.showCategory);
router.put("/update-category/:id",AuthCheck,RoleCheck("Super Admin", "Admin", "User"),CategoryController.update);
router.delete("/delete-category/:id",AuthCheck,RoleCheck("Super Admin", "Admin", "User"),CategoryController.destroy);

module.exports = router;