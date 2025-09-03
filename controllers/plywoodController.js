const Plywood = require('../models/plywoodModel')

// Add plywood product
exports.addPlywoodProductController = async (req, res) => {
  console.log("Inside addPlywoodProductController");
  const userId = req.userId;
  const { itemname, brand, category, description } = req.body;

  const productImg = req.files['productImg'] ? req.files['productImg'][0].filename : null;
  const productPdf = req.files['productPdf'] ? req.files['productPdf'][0].filename : null;

  if (!itemname || !brand || !category || !productImg || !description) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  try {
    const existingProduct = await Plywood.findOne({ itemname });
    if (existingProduct) {
      return res.status(406).json("Plywood product already exists");
    }

    const newPlywoodProduct = new Plywood({
      itemname,
      brand,
      category,
      productImg,
      productPdf,   // ✅ save pdf
      description,
      userId
    });

    await newPlywoodProduct.save();
    res.status(200).json(newPlywoodProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Get plywood products (User side)
exports.getPlywoodProductsController = async (req, res) => {
  console.log("Inside getPlywoodProductsController")
  try {
    const plywoodProducts = await Plywood.find()
    res.status(200).json(plywoodProducts)
  } catch (err) {
    res.status(401).json(err)
  }
}

// Get plywood products (Admin side)
exports.getAdminPlywoodProductsController = async (req, res) => {
  console.log("Inside getAdminPlywoodProductsController")
  try {
    const adminPlywoodProducts = await Plywood.find()
    res.status(200).json(adminPlywoodProducts)
  } catch (err) {
    res.status(401).json(err)
  }
}



// Edit plywood product
exports.editPlywoodProductController = async (req, res) => {
  const { pid } = req.params;
  const { itemname, brand, category, description } = req.body;
  const productImg = req.file ? req.file.filename : undefined;

  try {
    const updateData = { itemname, brand, category, description };
    if (productImg) updateData.productImg = productImg;

    const updatedProduct = await Plywood.findByIdAndUpdate(pid, updateData, { new: true });
    if (!updatedProduct) return res.status(404).json({ message: 'Product not found' });

    res.status(200).json(updatedProduct);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Delete plywood product
exports.deletePlywoodProductController = async (req, res) => {
  const { pid } = req.params;

  try {
    const deletedProduct = await Plywood.findByIdAndDelete(pid);
    if (!deletedProduct) return res.status(404).json({ message: 'Product not found' });

    res.status(200).json({ message: 'Plywood product deleted successfully' });
  } catch (err) {
    res.status(500).json(err);
  }
};
