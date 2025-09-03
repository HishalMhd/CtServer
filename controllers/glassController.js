const Glass = require('../models/glassModel')

// Add glass product
// Add glass product
exports.addGlassProductController = async (req, res) => {
  console.log("Inside addGlassProductController");
  const userId = req.userId;
  const { itemname, brand, category, description } = req.body;

  const productImg = req.files['productImg'] ? req.files['productImg'][0].filename : null;
  const productPdf = req.files['productPdf'] ? req.files['productPdf'][0].filename : null;

  if (!itemname || !brand || !category || !productImg || !description) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  try {
    const existingProduct = await Glass.findOne({ itemname });
    if (existingProduct) {
      return res.status(406).json("Glass product already exists");
    }

    const newGlassProduct = new Glass({
      itemname,
      brand,
      category,
      productImg,
      productPdf,   // ✅ save pdf
      description,
      userId
    });

    await newGlassProduct.save();
    res.status(200).json(newGlassProduct);
  } catch (err) {
    res.status(500).json(err);
  }
};


// ✅ Get all glass (User side)
exports.getGlassProductsController = async (req, res) => {
  console.log("Inside getGlassProductsController")
  try {
    const glassProducts = await Glass.find()
    res.status(200).json(glassProducts)
  } catch (err) {
    res.status(401).json(err)
  }
}

// ✅ Get all glass (Admin side)
exports.getAdminGlassProductsController = async (req, res) => {
  console.log("Inside getAdminGlassProductsController")
  try {
    const adminGlassProducts = await Glass.find()
    res.status(200).json(adminGlassProducts)
  } catch (err) {
    res.status(401).json(err)
  }
}


// Edit glass product
exports.editGlassProductController = async (req, res) => {
  const { pid } = req.params;
  const { itemname, brand, category, description } = req.body;
  const productImg = req.file ? req.file.filename : undefined;

  try {
    const updateData = { itemname, brand, category, description };
    if (productImg) updateData.productImg = productImg;

    const updatedGlass = await Glass.findByIdAndUpdate(pid, updateData, { new: true });
    res.status(200).json(updatedGlass);
  } catch (err) {
    res.status(401).json(err);
  }
};

// Delete glass product
exports.deleteGlassProductController = async (req, res) => {
  const { pid } = req.params;
  try {
    await Glass.findByIdAndDelete(pid);
    res.status(200).json({ message: "Glass product deleted successfully" });
  } catch (err) {
    res.status(401).json(err);
  }
};
