const mongoose = require('mongoose');
const subsubcategorySchema  = mongoose.Schema(
{
   
      subsubcategoryName  :  {
           type   : String,
           required  : [true ,  "Please add the subsubcategory Name"],
           minLength  :  [2 ,  'Mininmum length atleast  2'],
           maxLength  :  [50 ,  "Maximim length is 50"]

      },

      order  : {
               type  :  Number,
               required  :  [true , "please add the order" ]
       },

       image  :   String,

        parentcategory :{
              type   : String,
              ref :  "category" 
        },

        subcategory :{
              type  : String,
              ref :  "subcategory"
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


let subsubcategoryModal = mongoose.model("subsubcategory" , subsubcategorySchema)
module.exports  = {subsubcategoryModal}

