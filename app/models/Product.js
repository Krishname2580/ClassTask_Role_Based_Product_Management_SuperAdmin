const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    price: Number,

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },

    subcategory: {
        type: mongoose.Schema.Types.ObjectId
    }

}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);