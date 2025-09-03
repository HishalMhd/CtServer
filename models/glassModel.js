const mongoose = require('mongoose')

const glassSchema = new mongoose.Schema({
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
    type: String 
    
  },
  productPdf: { type: String }, 
  userId: { 
    type: String, 
    required: true 
    
  }
})

const Glass = mongoose.model('Glass', glassSchema)
module.exports = Glass
