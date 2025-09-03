const mongoose = require('mongoose')

const hardwareSchema = new mongoose.Schema({
    itemname: {
        type: String,
        required: true,
        trim: true
    },
    brand: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    productImg: {
        type: String,
        required: true
    },
    productPdf: { type: String },
    description: {
        type: String,
        required: true,
        trim: true
    },
    userId: {
        type: String,
        required: true
    }
}, { timestamps: true })

const hardware = mongoose.model("hardware", hardwareSchema)

module.exports = hardware
