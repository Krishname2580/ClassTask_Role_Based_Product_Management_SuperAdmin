const express = require("express");
const router = express.Router();

const DashboardController = require("../controllers/dashboardController");

const AuthCheck = require("../middleware/auth");
const RoleCheck = require("../middleware/role");

router.get("/dashboard", AuthCheck, RoleCheck("Super Admin", "Admin", "User"), DashboardController.dashboard);

module.exports = router;