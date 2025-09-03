const mongoose = require('mongoose')

const doorSchema = new mongoose.Schema({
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
    description: {
        type: String,
        required: true
    },
    productPdf: { type: String },
    userId: {
        type: String
    }
})

const doors = mongoose.model("doors", doorSchema)
module.exports = doors
