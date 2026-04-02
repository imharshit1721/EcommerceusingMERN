let subsubcategoryModal = require('../../model/subsubcategorymodel')
let categoryModal =  require("../../model/categorymodel")
const subcategoryModal =  require("../../model/subcategorymodel")


let  Addsubsubcategory =  async (req  , res)=>{
      
let insertObj   =  {...req.body} 
if(req.file){
if(req.file.filename){
     insertObj["image"] = req.file.filename
}}

const {subsubcategoryName} = req.body   
      
try{

 let findsubsubcat = await subsubcategoryModal.find({subsubcategoryName : subsubcategoryName  ,  deleted_at  : null})

 if(findsubsubcat.length >= 1){


       let obj = {
            "_status"  :  false,
            "message"  :   "data already exist"
          } 
         res.send(obj)   
}

else{

        let insertsubsubcat  =  await subsubcategoryModal.insertOne(insertObj)
         
           let obj = {
            "_status"  :  true,
            "message"  :  "Data inserted",
             "data"    :   insertsubsubcat
          } 

         res.send(obj)    

 }

}

catch(err){
             let errormessage  = []
            for(let a  in err.errors ){
            let obj = {}
            obj[a] = err.errors[a].message
            errormessage.push(obj)
              }
              
             let obj = {
            "_status"  :  false,
            "message"  :  "oops something error",
             errormessage
           } 

         res.send(obj)     
}   
  
}


let getparentcategory =  async (req ,  res)=>{
        
     let filter  = {
          status   : true,
          deleted_at  : null
     }

      let getparentcategory   = await categoryModal.find(filter).select('categoryName')

          let obj = {
          _status: true,
          _message: "parent category data",
          getparentcategory
           };

         res.send(obj);

      
}    


let getsubcategory = async(req  , res)=>{

      let {id} = req.params

      let filter = {
             parentcategory : id,
             status  : true,
             daleted_at  :  null,

      }

     let subcategorydata  =   await subcategoryModal.find(filter).select('subCategoryName')

      let obj = {
          _status: true,
          _message: "parent category data",
          subcategorydata 
      };

     res.send(obj);

      
       
}

module.exports = {Addsubsubcategory  , getparentcategory ,  getsubcategory  }