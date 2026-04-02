const subcategoryModal =  require("../../model/subcategorymodel")
let categoryModal =  require("../../model/categorymodel")

let Addsubcategory = async (req  ,res)=>{

    let insertObj  =  {...req.body}
    if(req.file){
        if(req.file.filename){
           insertObj["image"] = req.file.filename
        }
    }
    const {subCategoryName} = req.body   


    console.log("req.body" , req.body)
    console.log("insertobj" ,   insertObj)
    
    try{
    let findSubcategory  =   await subcategoryModal.find({subCategoryName :  subCategoryName , deleted_at : null})

    // console.log("length  = ", findSubcategory.length)
    // console.log(findSubcategory)
     
    if(findSubcategory.length  >= 1){
         let obj = {
            "_status"  :  false,
            "message"  :   "data already exist"
          } 
         res.send(obj)      
    }

    else{
         
        let insertsubcategorydata  =  await subcategoryModal.insertOne(insertObj)
             let obj = {
            "_status"  :  true,
            "message"  :  "Data inserted",
             "data"    :   insertsubcategorydata  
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


let viewsubcategory  =  async (req  , res)=>{
     let filter = {
     deleted_at: null,
  };

    let data = await subcategoryModal.find(filter).populate("parentcategory", 'categoryName');

    let obj = {
    _status: true,
    _message: "category View ",
    path : process.env.SUBCATEGORYPATH, 
    data,
  };
     
  console.log("view api"  ,data)
  res.send(obj);
}


let getparent =  async(req  , res)=>{
        let filter  ={

          status   : true,
          deleted_at  : null
        };


        let parentdata  =  await categoryModal.find(filter).select('categoryName')
        
          let obj = {
          _status: true,
          _message: "parent category data",
          parentdata
           };

  res.send(obj);

       





}



module.exports = {Addsubcategory , viewsubcategory  ,  getparent}