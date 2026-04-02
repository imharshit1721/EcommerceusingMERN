const mongoose = require('mongoose');

const faqSchema   = mongoose.Schema(
        
       {
         question  :  {

            type  : String,
            required  :  true
            // minLength  : [2 , "Please Fill Min 2 Char value in Color"],
            // maxlength  : 20,
            // match  : /^[a-zA-z ]{2, 15}$/,
         },

         answer : {
            type : String,
            required  :  true
         },

         order : {
            type : number,
            required  :  true 
         }
         ,

         status : {
              type  :  Boolean,
              default  : true
         },

         created_at : {
            type : Date, 
            default : Date.Now()
         },

         deleted_at : {
               type :  date,
               default  :  null
              
         }


       }

) 



let faqModal = mongoose.model("faq" , faqSchema)
module.exports  = faqModal