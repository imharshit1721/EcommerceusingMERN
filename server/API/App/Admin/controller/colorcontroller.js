
let colorModal  = require("../../model/colormodel")
let colorview = async(req , res)=>{
       
     try{

          let data  = await colorModal.find()          
          let obj  = {
          "_status" :  true,
          "message" :  "color router  view ok",
          data
        }

      res.send(obj)

     }   
      catch(err){

       let obj  = {
          "_status" :  false,
          "message" :  "something went wrong"
       }

      res.send(obj)

      }
}



let colorAdd =  async (req ,  res)=>{

      try{
        let existcolor = await colorModal.find({colorName : req.body.colorName})     
      //   console.log(existcolor)
      // console.log(existcolor.length) 
        if(existcolor.length >= 1 ){

              let obj  = {
          "_status" :  false,
          "message" :  "color alredy exist!",
        //   insertdata
      }

      res.send(obj)

        }

        else
            {
        let insertdata  =  await colorModal.insertOne(req.body)

        let obj  = {
          "_status" :  true,
          "message" :  "color added succesfully!",
          insertdata
      }

      res.send(obj)
    }
}

      catch(err){

         let errormessage = []
         for( let key in err.errors){
             let obj  =  {} 
             obj[key] = err.errors[key].message
             errormessage.push(obj)
             console.log(obj)      
           } 

           let obj  = {
           "_status" :  false,
           "message" :  "color not added",
            errormessage,
            err
      }


      res.send(obj)

      }
         
}



let colordelete  = async (req ,  res)=>{
             
       try{
         
             let  {id} = req.body

            let deletecolor = await colorModal.updateMany(
                {
                    _id : id
                } ,
                {
                  $set : {
                 deleted_at  : Date.now()
                }
                }
            );
            
            let obj  = {
            "_status" :  true,
            "message" :  "color router deleted post api ok",
            deletecolor
           }

          res.send(obj)
       }

       catch(err){
              
            let obj  = {
           "_status" :  false,
           "message" :  "failed to delete color",
           err

      }

          res.send(obj)
       }

       }
       
         


let colorupdate  = (req , res)=>{
         
      let obj = {
          "_status" : true,
          "message" : "color router update"
      }

      res.send(obj)
}



let colorstatus = async (req ,res)=>{

  // let changestatus       
  //         await Promise.all(data.map((element)=>{

  //             return(
                      
  //             changestatus  = colorModal.updateOne(
  //               {
  //                   _id :  element
  //               },

  //               {
  //                 $set : {
  //                   status  : false
  //               }
  //               }
  //           )                

  //             )
  //    }
  //   )
  // )
       

     try{

 
          let {data}  = req.body
        await   colorModal.updateMany(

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
          "message" : "color status changed",
          
      }

      res.send(obj)
    }
    catch(err){

             let obj = {
          "_status" : false,
          "message" : "oops color status not changed",
          err
      }

      res.send(obj)
          
    }
               
     
  }



module.exports = {colorview , colorAdd ,  colordelete ,colorupdate , colorstatus }