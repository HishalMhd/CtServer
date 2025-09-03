const KitchenFittings = require('../models/kitchenFittingsModel')

// Add kitchen fitting product
// Add kitchen fitting product
exports.addKitchenFittingsProductController = async (req, res) => {
  console.log("Inside addKitchenFittingsProductController")
  const userId = req.userId
  const { itemname, brand, category, description } = req.body

  const productImg = req.files['productImg'] ? req.files['productImg'][0].filename : null
  const productPdf = req.files['productPdf'] ? req.files['productPdf'][0].filename : null

  try {
    const existingProduct = await KitchenFittings.findOne({ itemname })
    if (existingProduct) {
      return res.status(406).json("Kitchen fitting product already exists")
    }

    const newKitchenFittings = new KitchenFittings({
      itemname, brand, category, productImg, productPdf, description, userId
    })

    await newKitchenFittings.save()
    res.status(200).json(newKitchenFittings)

  } catch (err) {
    res.status(500).json(err)
  }
}


// Get all kitchen fittings (User side)
exports.getKitchenFittingsProductsController = async (req, res) => {
  console.log("Inside getKitchenFittingsProductsController")
  try {
    const products = await KitchenFittings.find()
    res.status(200).json(products)
  } catch (err) {
    res.status(401).json(err)
  }
}

// Get all kitchen fittings (Admin side)
exports.getAdminKitchenFittingsProductsController = async (req, res) => {
  console.log("Inside getAdminKitchenFittingsProductsController")
  try {
    const adminProducts = await KitchenFittings.find()
    res.status(200).json(adminProducts)
  } catch (err) {
    res.status(401).json(err)
  }
}


// Edit kitchen fittings product
exports.editKitchenFittingsProductController = async (req, res) => {
    try {
        const { pid } = req.params;
        const { itemname, brand, category, description } = req.body;
        const productImg = req.file?.filename;

        const updatedData = { itemname, brand, category, description };
        if (productImg) updatedData.productImg = productImg;

        const updatedProduct = await KitchenFittings.findByIdAndUpdate(pid, updatedData, { new: true });
        res.status(200).json(updatedProduct);
    } catch (err) {
        res.status(500).json(err);
    }
};

// Delete kitchen fittings product
exports.deleteKitchenFittingsProductController = async (req, res) => {
    try {
        const { pid } = req.params;
        await KitchenFittings.findByIdAndDelete(pid);
        res.status(200).json("Product deleted successfully");
    } catch (err) {
        res.status(500).json(err);
    }
};