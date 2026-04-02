const { sanitizeFilter } = require("mongoose");
var jwt = require('jsonwebtoken');
let {usermodel}  = require("../../model/usermodel")
const bcrypt = require('bcrypt');
let {transporter} = require("../../configure/helper")
const saltRounds = 3;

let createuser = async (req  , res)=>{

// let password = "pradeep123"
// const hash  = bcrypt.hashSync(password , saltRounds)

// console.log("hash" , hash)
// if(bcrypt.compareSync("pradeep" , hash)){
//     console.log("Ws")
// }
// else{
//     console.log("Hello")
// }

// res.send("user create")

let  {name ,email , password ,phone} = req.body 
        console.log(email);
  let finduseremail =  await usermodel.find({email})
  let finduserphone  =  await usermodel.find({phone})


  // console.log("finduseremail" ,finduseremail)
  // console.log("finduserphone" , finduserphone)



try{
   
  if(finduseremail.length >= 1){

       let obj = {
       "_status" : false,
       "_message" : "email alredy exist",
       
     }
      res.send(obj)   
  }

  else if(finduserphone.length  >= 1){
        
        let obj = {
       "_status" : false,
       "_message" : "phone number alredy exist",
       
     }
      // console.log(false)
     res.send(obj)
    
  }
    
  else{

  const hash = bcrypt.hashSync(password, saltRounds);  
  insertObj = {
         name,
         email,
         phone,
         password : hash
     }
   
     let insertuser  =  await usermodel.insertOne(insertObj)

     let obj = {
       "_status" : true,
       "_message" : "Data inserted , User Register",
         "data"  : insertuser
     }

     res.send(obj)
}
}

    catch(err){
              let errormessage  = []
                for(let a  in err.errors){
                    let obj = {}
                    obj[a] = err.errors[a].message
                    errormessage.push(obj)
                }
         
          let obj = {

          "_status" : false,
          "_message" : "Data not inserted",
           errormessage,
        
          }

          res.send(obj)
           
    }

 }

 let loginuser = async(req , res)=>{

    let {email , password} = req.body    
    let findemail  =  await usermodel.findOne({email})

      console.log("findemail" , findemail)
 
     if(findemail){ 
             
            if(bcrypt.compareSync(password ,findemail.password)){
                    
               var token = jwt.sign({userid : findemail._id }, process.env.PRIVATEKEY);
             
                  let obj = {
                     "_status" : true,
                     "_message" : "user Login",
                     "data"  : findemail,
                     token  :  token
                  }
                  
                  res.send(obj)
            }
            else{
                    let obj = {
                     "_status" : false,
                     "_message" : "wrong password" 
                  }
                  res.send(obj)          
      }
      }
    else{
           let obj  = {
              "_status" : false,
              "_message" : "email does not exist"
           }
           res.send(obj)
    }  }
    

 let changepassword = async (req , res)=>{
                 
         let { oldpassword , newpassword} = req.body
       
            try{
                                  
               let token   = req.headers.authorization.split(" ")[1];
               let {oldpassword , newpassword} = req.body         
               var decoded = jwt.decode(token, process.env.PRIVATEKEY) 
               let  {userid} = decoded
               
               let finduser = await usermodel.findOne({_id : userid})

               if(finduser){
                  
                  let dbpassword  = finduser.password
                  // console.log("dbpassword" ,  finduser.password)
                  if(bcrypt.compareSync(oldpassword , dbpassword)){
                         
                  const hash = bcrypt.hashSync(newpassword, saltRounds);  
                  await usermodel.updateOne({
                         _id  : userid
                    },

                    {
                           password  : hash
                    }
                  )

                     let obj  = {
                        "_status" :  true,
                        "_message" : "password update"
                     }

                     res.send(obj)
                   
               }

               else{
                     let obj  = {
                        "_status" :  false,
                        "_message" : "Wrong password"
                     }

                     res.send(obj)
               }
            }

               else{

                   let obj   = {
                        "_status" : false,
                        "_message" : "Invalid email"
                   }
                  res.send(obj)
               }

             }

             catch(err){
                  //   res.send("not got")
                  res.send(err)
             }

    }



let forgetpassword = async (req, res) => {

        //  let {email} = req.body
  try {
    const info = await transporter.sendMail({
      from: '"Example Team" <h890ggn@gmail.com>',
      to: "vyas.harshit777@gmail.com",
      subject: "Reset Password",
      text: "Click to reset password",
      html: `
<div style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
  
  <div style="max-width:500px; margin:auto; background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 0 10px rgba(0,0,0,0.1);">
    
    <!-- Header -->
    <div style="background:#4CAF50; color:white; padding:15px; text-align:center; font-size:20px;">
      Password Reset
    </div>

    <!-- Body -->
    <div style="padding:20px; text-align:center;">
      <p style="font-size:16px; color:#333;">
        Hello,
      </p>

      <p style="font-size:14px; color:#555;">
        You requested to reset your password. Click the button below to continue.
      </p>

      <!-- Button -->
      <a href="http://localhost:3000/reset-password"
         style="display:inline-block; margin-top:15px; padding:12px 20px; background:#4CAF50; color:white; text-decoration:none; border-radius:5px; font-size:14px;">
         Reset Password
      </a>

      <p style="margin-top:20px; font-size:12px; color:#999;">
        If you did not request this, you can ignore this email.
      </p>
    </div>

    <!-- Footer -->
    <div style="background:#f1f1f1; padding:10px; text-align:center; font-size:12px; color:#777;">
      © 2026 Your Company
    </div>

  </div>

</div>
`
      ,
    });

    console.log("Message sent:", info.messageId);

    res.send({
      status: true,
      message: "Email sent successfully",
    });

  } catch (err) {
    console.error("Error while sending mail:", err);

    res.send({
      status: false,
      message: "Email not sent",
    });
  }
};



module.exports = {createuser , loginuser , changepassword  , forgetpassword }