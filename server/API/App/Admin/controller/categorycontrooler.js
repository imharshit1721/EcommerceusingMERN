let categoryModal =  require("../../model/categorymodel")
    // categoryModal

let Addcategory = async (req,   res)=>{

    let insertObj = {...req.body}
    console.log(req.body)
    //    console.log(req.file)
    // if(req.file.filename) { 
    //     insertObj["image"] = req.file.filename
    // }
     
    if (req.file) {
    if (req.file.filename) {
      insertObj["image"] = req.file.filename;
    }
  }
    // else{
    //       continue;
    // }

    console.log("insertObj" , insertObj)


    try{
            

        let {categoryName} = req.body     
        let findcategory = await categoryModal.find({categoryName  : categoryName , deleted_at : null})
        // console.log(findcategory) 
        // console.log("findcategorylength" , findcategory.length)
        if(findcategory.length  >= 1){

         let obj = {
            "_status"  :  false,
            "message"  :   "data already exist"
          } 

         res.send(obj)

        }

        else{
           let insertData  = await categoryModal.insertOne(insertObj)

            let obj = {
            "_status"  :  true,
            "message"  :   "Data Inserted",
            "data"  :  insertData
         } 

         res.send(obj)

        }        
    }

    catch(err){
             
            let errormessage  = []
            for(let a  in err.errors ){
               
                let obj = {}
                // console.log(a)
                obj[a] = err.errors[a].message

                errormessage.push(obj)

            }

            let obj = {
            "_status"  :  false,
            "message"  :   "oops  Data is not send",
            errormessage
            } 

         res.send(obj)

    }
      

}



let Viewcategory = async (req , res)=>{
                   
        try{
           
              let findCategory  =  await categoryModal.find()

              let obj = {
                   _status  :  true,
                   _message  :  "Data found",
                   path  :  process.env.CATEGORYPATH,
                   data  :  findCategory
              }


              res.send(obj)
             
        }

        catch(err){

               let obj = {
                   _status   :  false,
                   _message  :  "Data Not found",
                   err
              }

              res.send(obj)

        }
}



module.exports = {Addcategory , Viewcategory}
