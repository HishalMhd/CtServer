const Hardware = require('../models/hardwareModel')

// Add hardware product
exports.addHardwareProductController = async (req, res) => {
  console.log("Inside addHardwareProductController");
  const userId = req.userId;
  const { itemname, brand, category, description } = req.body;

  // handle multiple files
  const productImg = req.files['productImg'] ? req.files['productImg'][0].filename : null;
  const productPdf = req.files['productPdf'] ? req.files['productPdf'][0].filename : null;

  if (!itemname || !brand || !category || !productImg) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  try {
    const existingProduct = await Hardware.findOne({ itemname });
    if (existingProduct) {
      return res.status(406).json("Hardware product already exists");
    }

    const newHardwareProduct = new Hardware({
      itemname,
      brand,
      category,
      productImg,
      productPdf,   // ✅ save pdf
      description,
      userId
    });

    await newHardwareProduct.save();
    res.status(200).json(newHardwareProduct);

  } catch (err) {
    console.error("Error adding hardware product:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get all hardware (User side)
exports.getHardwareProductsController = async (req, res) => {
    console.log("Inside getDoorProductsController")
    try {
        const hardwareProducts = await Hardware.find()
        res.status(200).json(hardwareProducts)
    } catch (err) {
        res.status(401).json(err)
    }
}

// Get all hardware (Admin side)
exports.getAdminHardwareProductsController = async (req, res) => {
  console.log("Inside getAdminHardwareProductsController")
  try {
    const adminHardwareProducts = await Hardware.find()
    res.status(200).json(adminHardwareProducts)
  } catch (err) {
    res.status(401).json(err)
  }
}



// Edit hardware product
exports.editHardwareProductController = async (req, res) => {
    console.log("Inside editHardwareProductController");
    const { itemname, brand, category, description, productImg } = req.body;
    const uploadImg = req.file ? req.file.filename : productImg;
    const { pid } = req.params;
    const userId = req.userId;

    try {
        const updatedProduct = await Hardware.findByIdAndUpdate(
            { _id: pid },
            { itemname, brand, category, description, productImg: uploadImg, userId },
            { new: true }
        );
        res.status(200).json(updatedProduct);
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
}

// Delete hardware product
exports.deleteHardwareProductController = async (req, res) => {
    console.log("Inside deleteHardwareProductController");
    const { pid } = req.params;

    try {
        const deletedProduct = await Hardware.findByIdAndDelete({ _id: pid });
        res.status(200).json(deletedProduct);
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
}
