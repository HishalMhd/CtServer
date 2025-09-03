const multer=require('multer')


const storage=multer.diskStorage({
    destination:(req,file,callback)=>{


        callback(null,'./uploads')

    },
    filename:(req,file,callback)=>{
        callback(null,`image-${Date.now()}-${file.originalname}`)
    }
})

const fileFilter = (req, file, callback) => {
    // Accept images and PDFs
    if (file.mimetype.startsWith('image/') || file.mimetype == 'application/pdf') {
        callback(null, true);
    } else {
        callback(null, false);
    }
};

const multerMiddleware=multer({storage,fileFilter})
module.exports=multerMiddleware