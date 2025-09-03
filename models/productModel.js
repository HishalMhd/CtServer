const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    itemname: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    productImg: {
        type: String,
        required: true
    },
    productPdf: {   // <-- Add this line
        type: String
    },
    description: {
        type: String,
        required: true
    },
    userId: {
        type: String
    }
})

const homeproducts = mongoose.model("products", productSchema)
module.exports = homeproducts
