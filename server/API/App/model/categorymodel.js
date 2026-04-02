const mongoose = require('mongoose');
const categorySchema  = mongoose.Schema(
        
       {
         categoryName  :  {

            type  : String,
            required  :  [true, "please add the categoryName"],
            minLength : [2, "Please Fill Min 2 Char value in Color"],
            maxlength  : [50 , "Please Fill Max 20 Char value in Color"]
            // match  : /^[a-zA-z ]{2, 15}$/,
       },

         image : String ,
         
         order :{
            type : Number,
            required  :  [true , "please add the order" ]
         }
         ,

         status : {
              type  :  Boolean,
              default  : true
         },

         slug  : String,

        

         created_at : {
            type : Date, 
            default : Date.now()
         },

            updated_at: {
            type: Date,
            default: Date.now()
        },

         deleted_at : {
               type :  Date,
               default  :  null
              
         }


       }

) 



let categoryModal = mongoose.model("category" , categorySchema)
module.exports  = categoryModal 

