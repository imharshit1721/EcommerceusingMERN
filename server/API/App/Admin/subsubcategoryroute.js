let express   = require("express")
let subsubcategoryroute  = express.Router()

const {Addsubsubcategory , getparentcategory ,  getsubcategory  }   =  require("./controller/Subsubcategorycontroller")

const multer  =  require("multer")


let storage = multer.diskStorage({

        destination : function(req, file , cb){
                cb(null , 'uploads/subsubcategories')
        },

        
        filename  : function(req ,  file  , cb){
                cb(null  , Date.now()+file.originalname)
}

})

let upload = multer({
            storage  : storage
})

subsubcategoryroute.post("/add" , upload.single("image") , Addsubsubcategory)
subsubcategoryroute.get("/parent" , getparentcategory)
subsubcategoryroute.get("/parent/:id" , getsubcategory)


module.exports  = {subsubcategoryroute}



