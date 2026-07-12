const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema({

    roleName: {
        type: String,
        enum: ["Super Admin", "Admin", "User"],
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Role", roleSchema);