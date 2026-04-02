const mongoose = require('mongoose');

const userSchema  =  mongoose.Schema(

{
         name  :    {     
          type   : String,
          required : [true ,  "Please enter the name"],
          minLength  : [2 , "minimum lemgth should be 2"],
          maxLength  : [70 , "maximunm length is 70"]
       },

      email: {
          type: String,
          required: [true, "Email is required"],
          validate: {
          validator: async function (v) {
            const user = await this.constructor.findOne({
                email: v,
                deleted_at: null
            });
            return !user; // return true if email NOT found
        },
        message: "Email already exists"
    }
     }  ,

       password  :{
          type   : String,
          required  : [true  ,"Password is required"],
          
       },

       phone  : {
          type   : String,
          required  :  [true ,  "Phone is required"],
            validate: {
          validator: async function (v) {
            const user = await this.constructor.findOne({
                phone: v,
                deleted_at: null
            });
            return !user; // return true if email NOT found
        },
        message: "Phone is already exists"
       }
      },
       gender  : {

              type  : Number,
              enum  : [1,2],
              default  :  1
       },

       image : String,
       Address : String,

        created_at : {
            type : Date, 
            default : Date.now()
         },

        updated_at: {
            type: Date,
            default: Date.now()
        },

}

)


let usermodel  = mongoose.model("user" , userSchema)

module.exports  = {usermodel}
