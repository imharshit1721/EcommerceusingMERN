const mongoose = require('mongoose');
const colorSchema  = mongoose.Schema(


   
       {
         colorName  :  {

            type  : String  ,
            required  :  [true, "please add the colorName"],
            minLength : [2, "Please Fill Min 2 Char value in Color"],
            maxlength  : [20 , "Please Fill Max 20 Char value in Color"],
            // match  : /^[a-zA-z ]{2, 15}$/,
       },

       
         colorcode : {
                
            type :  String ,
            required  :  [true , "please add the colorcode"]

         },

         order :{
            type : Number,
            required  :  [true , "please add the order" ]
         }
         ,

         status : {
              type  :  Boolean,
              default  : true
         },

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


let colorModal = mongoose.model("color" , colorSchema)


module.exports  = colorModal 

