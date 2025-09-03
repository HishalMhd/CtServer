const homeproducts=require('../models/productModel') 
const doors=require('../models/doorModel')
const Glass=require('../models/glassModel')
const hardware=require ('../models/hardwareModel')
const KitchenFittings=require('../models/kitchenFittingsModel')
const Plywood=require('../models/plywoodModel')

exports.addHomeProductController = async (req, res) => {
    console.log("inside addHomeProductController");
    const userId = req.userId;
    console.log(userId);

    const { itemname, brand, category, description } = req.body;

    const productImg = req.files['productImg'] ? req.files['productImg'][0].filename : null;
    const productPdf = req.files['productPdf'] ? req.files['productPdf'][0].filename : null;

    if (!itemname || !brand || !category || !productImg) {
        return res.status(400).json({ message: "Required fields missing" });
    }

    try {
        const existingProduct = await homeproducts.findOne({ itemname });
        if (existingProduct) {
            return res.status(406).json("Product already exists");
        } else {
            const newProduct = new homeproducts({
                itemname,
                brand,
                category,
                description,
                productImg,
                productPdf, // Save PDF filename
                userId
            });
            await newProduct.save();
            res.status(200).json(newProduct);
        }
    } catch (err) {
        console.error(err);
        res.status(500).json(err);
    }
};



exports.getHomeProductController=async(req,res)=>{

    console.log("Inside getHomeProductController");

    try {

        const homeProducts=await homeproducts.find()
        res.status(200).json(homeProducts)
        
    } catch (err) {
        res.status(401).json(err)
        
    }
    
}




exports.getAdminHomeProductController=async(req,res)=>{

    console.log("Inside getHomeProductController");

    try {

        const adminHomeProducts=await homeproducts.find()
        res.status(200).json(adminHomeProducts)
        
    } catch (err) {
        res.status(401).json(err)
        
    }
    
}


exports.editHomeProducts=async(req,res)=>{
    console.log("inside editHomeProducts");

    const {itemname,brand,category,description,productImg}=req.body
    const uploadImg=req.file?req.file.filename:productImg
    const userId=req.userId
    const {pid}=req.params

    try {

        const updatedProduct=await homeproducts.findByIdAndUpdate({_id:pid},{itemname,brand,category,description,productImg:uploadImg,userId},{new:true})
        await updatedProduct.save()
        res.status(200).json(updatedProduct)


        
    } catch (err) {
        res.status(401).json(err)
        
    }
    
}

exports.deleteHomeProducts=async(req,res)=>{
    console.log("inside deleteHomeProducts");

    const {pid}=req.params 
    try {

        const removedProduct=await homeproducts.findByIdAndDelete({_id:pid})
        res.status(200).json(removedProduct)
        
        
    } catch (err) {
        res.status(401).json(err)
        
    }
    
}



// Get single product by ID
exports.getHomeProductByIdController = async (req, res) => {
    const { pid } = req.params;
    try {
        const product = await homeproducts.findById(pid);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (err) {
        res.status(500).json(err);
    }
};

// ✅ One universal endpoint
exports.getProductByIdController = async (req, res) => {
    const { pid } = req.params
    try {
        let product =
            (await homeproducts.findById(pid)) ||
            (await hardware.findById(pid)) ||
            (await Plywood.findById(pid)) ||
            (await Glass.findById(pid)) ||
            (await doors.findById(pid)) ||
            (await KitchenFittings.findById(pid))

        if (!product) {
            return res.status(404).json({ message: "Product not found" })
        }

        res.status(200).json(product)
    } catch (err) {
        console.error("Error in getProductByIdController:", err)
        res.status(500).json({ message: "Server error", error: err.message })
    }
}






// ✅ Get all products from all categories
exports.getAllProductsController = async (req, res) => {
    try {
        const home = await homeproducts.find()
        const door = await doors.find()
        const glass = await Glass.find()
        const hardwareProducts = await hardware.find()
        const kitchen = await KitchenFittings.find()
        const plywood = await Plywood.find()

        // Merge all categories into one array
        const allProducts = [
            ...home,
            ...door,
            ...glass,
            ...hardwareProducts,
            ...kitchen,
            ...plywood
        ]

        res.status(200).json(allProducts)
    } catch (err) {
        console.error("Error in getAllProductsController:", err)
        res.status(500).json({ message: "Server error", error: err.message })
    }
}
