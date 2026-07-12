const express = require("express");
const router = express.Router();

const UserController = require("../controllers/userController");

const authCheck = require("../middleware/auth");
const roleCheck = require("../middleware/role");



// Get All Users
router.get("/getAllUsers",authCheck,roleCheck("Super Admin", "Admin"),UserController.getAllUsers);

// Create User/Admin
router.post("/createUser", authCheck,roleCheck("Super Admin", "Admin"),UserController.createUser);

// Get Single User
router.get("/viewDetails/:id",authCheck,roleCheck("Super Admin", "Admin"),UserController.viewDetails);

// Update User
router.put( "/update/:id",authCheck,roleCheck("Super Admin", "Admin"),UserController.update);

// Activate / Deactivate User
router.patch("/status/:id",authCheck,roleCheck("Super Admin", "Admin"),UserController.changeStatus);

// Delete User
router.delete("/delete/:id",authCheck,roleCheck("Super Admin", "Admin"),UserController.destroy);

module.exports = router;