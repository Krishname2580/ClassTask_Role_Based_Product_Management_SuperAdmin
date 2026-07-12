const express = require("express");
const router = express.Router();

const roleController = require("../controllers/roleController");
const authCheck= require("../middleware/auth");
const checkRole= require("../middleware/role");


router.post("/create-role",authCheck,checkRole("Super Admin"),roleController.createRole)
router.get("/getAllRoles",authCheck,roleController.getAllRoles);
router.get("/getRole/:id",authCheck,roleController.getRole);
router.put("/update-role/:id",authCheck,checkRole("Super Admin"),roleController.updateRole);
router.delete("/delete-role/:id",authCheck,checkRole("Super Admin"),roleController.deleteRole);

module.exports = router;