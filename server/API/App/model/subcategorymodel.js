const mongoose = require('mongoose');
const subcategorySchema  = mongoose.Schema(

       {

        subCategoryName  :  {
               
               type   :   String,
               required  :  [true ,  "Please add the subcategoryname"],
               minLength : [2, "Please Fill Min 2 Char value in subcategoryname"],
               maxlength  : [50 , "Please Fill Max 50 Char value in subcategoryname"]
            
        },

        order  : {
               type  :  Number,
               required  :  [true , "please add the order" ]
        } ,

        image  :   String,
        parentcategory :{
              type   : String,
              ref :  "category" 
        },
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




let subcategoryModal = mongoose.model("subcategory" , subcategorySchema)
module.exports  = subcategoryModal


