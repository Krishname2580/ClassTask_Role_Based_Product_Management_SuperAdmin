const express = require("express");

const router = express.Router();

const ProductEjsController = require("../controllers/producteEjsController");

const AuthCheckEjs = require("../middleware/authCheckEjs");
const RoleCheckEjs = require("../middleware/roleCheckEjs");

// ==================== Login ====================

router.get("/", ProductEjsController.loginPage);
router.get("/login", ProductEjsController.loginPage);
router.post("/auth/login", ProductEjsController.loginEjs);

// ==================== Dashboard ====================

router.get(
    "/auth/dashboard",
    AuthCheckEjs,
    ProductEjsController.dashboardEjs
);

// ==================== Users ====================

router.get(
    "/users",
    AuthCheckEjs,
    RoleCheckEjs("Super Admin", "Admin"),
    ProductEjsController.users
);

router.get(
    "/users/create",
    AuthCheckEjs,
    RoleCheckEjs("Super Admin", "Admin"),
    ProductEjsController.addUser
);

// ==================== Categories ====================

router.get(
    "/categories",
    ProductEjsController.categories
);

router.get(
    "/categories/create",
    ProductEjsController.addCategory
);

// ==================== Subcategories ====================

router.get(
    "/subcategories",
    ProductEjsController.subCategories
);

router.get(
    "/subcategories/create",
    ProductEjsController.addSubCategory
);

// ==================== Products ====================

router.get(
    "/products",
    ProductEjsController.products
);

router.get(
    "/products/create",
    ProductEjsController.addProduct
);

module.exports = router;