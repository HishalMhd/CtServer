const express = require('express')
const router = new express.Router()
const userController = require('../controllers/userController')
const productController = require('../controllers/productController')
const jwtMiddleware = require('../middlewares/jwtMiddleware')
const multerMiddleware = require('../middlewares/multerMiddleware')
const doorController = require('../controllers/doorController')
const hardwareController = require('../controllers/hardwareController')
const plywoodController = require('../controllers/plywoodController')
const glassController = require('../controllers/glassController')
const kitchenFittingsController = require('../controllers/kitchenFittingsController')


router.post('/register', userController.userRegisterController)
router.post('/login', userController.userLoginController)
router.post('/home-add-product', jwtMiddleware, multerMiddleware.fields([{ name: 'productImg', maxCount: 1 }, { name: 'productPdf', maxCount: 1 }]), productController.addHomeProductController)
router.get('/get-home-products', productController.getHomeProductController)
router.get('/get-admin-home-products', jwtMiddleware, productController.getAdminHomeProductController)
router.put('/edit-home-products/:pid', jwtMiddleware, multerMiddleware.single('productImg'), productController.editHomeProducts)
router.delete('/delete-home-products/:pid', jwtMiddleware, productController.deleteHomeProducts)
// Home product by ID
router.get('/home-product/:pid', productController.getHomeProductByIdController);
router.get('/products/:pid', productController.getProductByIdController)
// ✅ All products route
router.get('/products', productController.getAllProductsController)






// Door routes
router.post('/door-add-product', jwtMiddleware, multerMiddleware.fields([{ name: 'productImg', maxCount: 1 },{ name: 'productPdf', maxCount: 1 }]), doorController.addDoorProductController)
router.get('/get-door-products', doorController.getDoorProductsController)
router.get('/get-admin-door-products', jwtMiddleware, doorController.getAdminDoorProductsController)
router.put('/edit-door-product/:pid', jwtMiddleware, multerMiddleware.single('productImg'), doorController.editDoorProductController);
router.delete('/delete-door-product/:pid', jwtMiddleware, doorController.deleteDoorProductController);


// Hardware routes
router.post('/hardware-add-product', jwtMiddleware, multerMiddleware.fields([{ name: 'productImg', maxCount: 1 },{ name: 'productPdf', maxCount: 1 }]), hardwareController.addHardwareProductController)
router.get('/get-hardware-products', hardwareController.getHardwareProductsController)
router.get('/get-admin-hardware-products', jwtMiddleware, hardwareController.getAdminHardwareProductsController)
router.put('/edit-hardware-product/:pid', jwtMiddleware, multerMiddleware.single('productImg'), hardwareController.editHardwareProductController);
router.delete('/delete-hardware-product/:pid', jwtMiddleware, hardwareController.deleteHardwareProductController);



// Add plywood product
router.post('/plywood/add', jwtMiddleware, multerMiddleware.fields([{ name: 'productImg', maxCount: 1 },{ name: 'productPdf', maxCount: 1 }]), plywoodController.addPlywoodProductController)

// Get plywood products (User)
router.get('/plywood', plywoodController.getPlywoodProductsController)

// Get plywood products (Admin)
router.get('/admin/plywood', jwtMiddleware, plywoodController.getAdminPlywoodProductsController)

// Edit plywood product
router.put('/edit-plywood-product/:pid', jwtMiddleware, multerMiddleware.single('productImg'), plywoodController.editPlywoodProductController);

// Delete plywood product
router.delete('/delete-plywood-product/:pid', jwtMiddleware, plywoodController.deletePlywoodProductController);





// Glass routes
router.post('/glass-add-product', jwtMiddleware, multerMiddleware.fields([{ name: 'productImg', maxCount: 1 },{ name: 'productPdf', maxCount: 1 }]), glassController.addGlassProductController)
router.get('/get-glass-products', glassController.getGlassProductsController)
router.get('/get-admin-glass-products', jwtMiddleware, glassController.getAdminGlassProductsController)
router.put('/edit-glass-product/:pid', jwtMiddleware, multerMiddleware.single('productImg'), glassController.editGlassProductController);
router.delete('/delete-glass-product/:pid', jwtMiddleware, glassController.deleteGlassProductController);







// Kitchen fittings routes
router.post('/kitchenfittings-add-product', jwtMiddleware, multerMiddleware.fields([{ name: 'productImg', maxCount: 1 },{ name: 'productPdf', maxCount: 1 }   ]), kitchenFittingsController.addKitchenFittingsProductController)
router.get('/get-kitchenfittings-products', kitchenFittingsController.getKitchenFittingsProductsController)
router.get('/get-admin-kitchenfittings-products', jwtMiddleware, kitchenFittingsController.getAdminKitchenFittingsProductsController)
router.put('/edit-kitchenfittings-product/:pid',
    jwtMiddleware,
    multerMiddleware.single('productImg'),
    kitchenFittingsController.editKitchenFittingsProductController
);

router.delete('/delete-kitchenfittings-product/:pid',
    jwtMiddleware,
    kitchenFittingsController.deleteKitchenFittingsProductController
);





module.exports = router
