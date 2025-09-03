const doors = require('../models/doorModel')

// Add door product
exports.addDoorProductController = async (req, res) => {
    console.log("Inside addDoorProductController");
    const userId = req.userId;
    const { itemname, brand, category, description } = req.body;

    const productImg = req.files['productImg'] ? req.files['productImg'][0].filename : null;
    const productPdf = req.files['productPdf'] ? req.files['productPdf'][0].filename : null;

    if (!itemname || !brand || !category || !productImg || !description) {
        return res.status(400).json({ message: "Required fields missing" });
    }

    try {
        const existingProduct = await doors.findOne({ itemname });
        if (existingProduct) {
            return res.status(406).json("Door product already exists");
        }

        const newDoorProduct = new doors({
            itemname,
            brand,
            category,
            productImg,
            productPdf,  // ✅ Save PDF filename
            description,
            userId
        });

        await newDoorProduct.save();
        res.status(200).json(newDoorProduct);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Get all doors (User side)
exports.getDoorProductsController = async (req, res) => {
    console.log("Inside getDoorProductsController")
    try {
        const doorProducts = await doors.find()
        res.status(200).json(doorProducts)
    } catch (err) {
        res.status(401).json(err)
    }
}

// Get all doors (Admin side)
exports.getAdminDoorProductsController = async (req, res) => {
    console.log("Inside getAdminDoorProductsController")
    try {
        const adminDoorProducts = await doors.find()
        res.status(200).json(adminDoorProducts)
    } catch (err) {
        res.status(401).json(err)
    }
}


// Edit door product
exports.editDoorProductController = async (req, res) => {
  const { pid } = req.params;
  const { itemname, brand, category, description } = req.body;
  const productImg = req.file ? req.file.filename : undefined;

  try {
    const updatedProduct = await doors.findByIdAndUpdate(
      pid,
      { itemname, brand, category, description, ...(productImg && { productImg }) },
      { new: true }
    );
    res.status(200).json(updatedProduct);
  } catch (err) {
    res.status(401).json(err);
  }
};

// Delete door product
exports.deleteDoorProductController = async (req, res) => {
  const { pid } = req.params;

  try {
    await doors.findByIdAndDelete(pid);
    res.status(200).json("Door product deleted successfully");
  } catch (err) {
    res.status(401).json(err);
  }
};
