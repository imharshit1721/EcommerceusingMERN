const mongoose = require('mongoose');

const MaterialSchema   = mongoose.Schema(
    
    
    {

      categoryname : {
          type  : String,
          required : [true , "Please add the Material name"],
          minLength : [1 , "please enter atleast one length"],
          maxLength : [30 , "Max Length of  Word is 30 "]
      },

      order :{
          type  : Number,
          required  :  [true, "please add the order"]
      },

         status : {
              type  :  Boolean,
              default  : true
         },

           created_at : {
            type : Date, 
            default : Date.now()
         },

         deleted_at : {
               type :  Date,
               default  :  null
              
         }

   
})


let MaterialModal = mongoose.model("Material" , MaterialSchema)
module.exports  = MaterialModal