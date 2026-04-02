let express = require("express")
let subcategoryrouter = express.Router()
const  {Addsubcategory , viewsubcategory  , getparent} = require("./controller/Subcategorycontroller")
const multer  =  require("multer")


let storage = multer.diskStorage({

        destination : function(req, file , cb){
                cb(null , 'uploads/subcategories')
        },

        
        filename  : function(req ,  file  , cb){
                cb(null  , Date.now()+file.originalname)
}

})

let upload = multer({
            storage  : storage
})


subcategoryrouter.post("/add" , upload.single("image") , Addsubcategory)
subcategoryrouter.get("/view" , viewsubcategory)
subcategoryrouter.get("/parent" , getparent)

module.exports = {subcategoryrouter}