let MaterialModal  = require("../../model/materialmodel")

let Materialview  = async(req , res)=>{

         
                 
              let filter  =  {
                    deleted_at : null
              }
               
                let materiallist =   await MaterialModal.find(filter)

                let obj = {   

                 "_status" :  true,
                 "message" :  "Material  router view api ok",
                 materiallist
  
                } 

                  res.send(obj)
              
               }
  

let Materialadd  = async (req , res)=>{

            console.log(req.body)
           
   try{

     let findmaterial = await MaterialModal.find({
                  
                categoryname : req.body.categoryname
                  
                
     })


    let findmaterialorder = await MaterialModal.find({
                  order : req.body.order
     })
            
      // console.log(findmaterial)
      // console.log(findmaterialorder)
        
 
       if(findmaterial.length > 0){
         
        let obj  = {
          "_status" :  false,
          "message" :  "Material name is exist"
        }
      
       res.send(obj)
     }

     else if(findmaterialorder.length  > 0){

            let obj  = {
          "_status" :  false,
          "message" :  "Material order is taken"
        }

            res.send(obj)

       }

       else{
           
        let insertMaterial  =   await MaterialModal.insertOne(req.body)
         
        let obj  = {

          "_status" :  true,
          "message" :  "Material  router added ok"
        }
      
       res.send(obj)
     

       }
               


       }        
     

       catch(err){
           
         let errormessage  = []

         for(let a in err.errors){
              let obj = {}
               obj[a] =  err.errors[a].message
               errormessage.push(obj)
         }    

         let obj  = {
          "_status" :  false,
          "message" :  "Material not added",
           errormessage 
        }
      
       res.send(obj)
           
       }

    }



 
 


let Materialchange = async (req , res)=>{

             try{
                
              let {id} = req.params
              let data = req.body

              // console.log("id" , id) ,
              // console.log("reqbody" , req.body)

              let materialupdate = await MaterialModal.updateMany(
                { _id  : id} , 
                {
                  $set : data
                }
              );
            let obj  = {

          "_status" :  true,
          "message" :  "Material  data update",
          materialupdate
         }
      
       res.send(obj)

             }

             catch(err){


          let obj  = {

          "_status" :  false,
          "message" :  "Material  not upadated",
          err
         }


         
      
       res.send(obj)


             }
  
}

let Materialsingledata = async (req , res)=>{
        
  try{
      
      let { id } = req.params
      let singledatafind  = await MaterialModal.findById(id)
      console.log(id)
      
      let obj = {
             "_status" : true,
             "message" : " Single Data found",
             "data"   : singledatafind
      }


      res.send(obj)
    
   }

  catch(err){
            
          let obj = {
             "_status" : false,
             "message" : "Single Data not found"
          }


      res.send(obj)
    
  }
     
  
}


let Materialdelete = async (req , res)=>{
            
        
       try{
             let data = req.body 
            //  console.log(req.body)
            //  console.log(data)
        let  deleteMaterial = await MaterialModal.updateMany(
          {
            _id  : data
          },

          {
            $set:
            {
                  deleted_at : Date.now()
               
            },
        }

        )
               
          let obj  = {
          "_status" :  true,
          "message" :  "Material   deleted"
      }
      
       res.send(obj)
          
           

       }   
       
       
       catch(err){

             let obj  = {

          "_status" :  false,
          "message" :  "Material Not  deleted",
          err
      }
      
       res.send(obj)

       }


  
}


let Materialstatus = async (req ,  res)=>{
  
       try{

          let {data}  = req.body
          console.log(req.body)
          await MaterialModal.updateMany(
  
            {_id : data},
            [
              {
                $set : {
                  status  : {
                      $not : '$status'
                  }
                }
              }
            ],
            {
                 updatePipeline : true
            }
          ) 
  
          let obj = {
            "_status" : true,
            "message" : "Material status changed",
            
        }
  
        res.send(obj)
      }
      catch(err){
  
            let obj = {
            "_status" : false,
            "message" : "oops Material status not changed",
            err
        }
  
        res.send(obj)
            
      }

  

  
  }

module.exports = {Materialview ,   Materialadd , Materialchange   , Materialdelete , Materialstatus , Materialsingledata}    