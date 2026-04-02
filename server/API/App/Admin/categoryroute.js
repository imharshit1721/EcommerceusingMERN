let express = require("express")
let categoryrouter = express.Router()

const multer  =  require("multer")
let {Addcategory , Viewcategory} =   require("./controller/categorycontrooler")

// const upload = multer({
//       dest   :  "uploads/categories"
// })


let storage = multer.diskStorage({

        destination : function(req, file , cb){
                cb(null , 'uploads/categories')
        },

        
        filename  : function(req ,  file  , cb){
                cb(null  , Date.now()+file.originalname)
}

})

let upload = multer({
            storage  : storage
})


categoryrouter.post("/add" , upload.single("image"), Addcategory)
categoryrouter.get("/view" , Viewcategory)

module.exports  = {categoryrouter}


