const mongoose = require('mongoose')

const plywoodSchema = new mongoose.Schema({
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
    type: String, 
    required: true 
}
})

const Plywood = mongoose.model('Plywood', plywoodSchema)

module.exports = Plywood