const express = require("express");
const router = express.Router();

const AuthController = require("../controllers/authController");
const authCheck = require("../middleware/auth");


router.post("/create-super-admin", AuthController.createSuperAdmin);
router.post("/login", AuthController.login);
router.post("/logout", authCheck, AuthController.logout);

module.exports = router;