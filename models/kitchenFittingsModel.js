const mongoose = require('mongoose')

const kitchenFittingsSchema = new mongoose.Schema({
  itemname: {
    type: String,
    required: true,
    unique: true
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
    type: String
  },
  productPdf: { type: String },
  userId: {
    type: String,
    required: true
  }
})

const KitchenFittings = mongoose.model('KitchenFittings', kitchenFittingsSchema)
module.exports = KitchenFittings
