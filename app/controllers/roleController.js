const Role = require("../models/Roles");

class RoleController {

    // Create Role
    async createRole(req, res) {
        try {

            const { roleName } = req.body;

            if (!roleName) {
                return res.status(400).json({
                    status: false,
                    message: "Role name is required"
                });
            }

            const existRole = await Role.findOne({ roleName });

            if (existRole) {
                return res.status(400).json({
                    status: false,
                    message: "Role already exists"
                });
            }

            const role = await Role.create({
                roleName
            });

            return res.status(201).json({
                status: true,
                message: "Role created successfully",
                data: role
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }
    }

    // Get All Roles
    async getAllRoles(req, res) {
        try {

            const roles = await Role.find().sort({ createdAt: -1 });

            return res.status(200).json({
                status: true,
                total: roles.length,
                data: roles
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }
    }

    // Get Single Role
    async getRole(req, res) {
        try {

            const role = await Role.findById(req.params.id);

            if (!role) {
                return res.status(404).json({
                    status: false,
                    message: "Role not found"
                });
            }

            return res.status(200).json({
                status: true,
                data: role
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }
    }

    // Update Role
    async updateRole(req, res) {
        try {

            const { roleName } = req.body;

            const role = await Role.findById(req.params.id);

            if (!role) {
                return res.status(404).json({
                    status: false,
                    message: "Role not found"
                });
            }

            role.roleName = roleName || role.roleName;

            await role.save();

            return res.status(200).json({
                status: true,
                message: "Role updated successfully",
                data: role
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }
    }

    // Delete Role
    async deleteRole(req, res) {
        try {

            const role = await Role.findById(req.params.id);

            if (!role) {
                return res.status(404).json({
                    status: false,
                    message: "Role not found"
                });
            }

            await Role.findByIdAndDelete(req.params.id);

            return res.status(200).json({
                status: true,
                message: "Role deleted successfully"
            });

        } catch (error) {

            return res.status(500).json({
                status: false,
                message: error.message
            });

        }
    }

}

module.exports = new RoleController();