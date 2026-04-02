const express  = require("express")
const authrouter = express.Router()
let {createuser, loginuser , changepassword , forgetpassword } = require("./controller/authcontroller")



authrouter.post('/create' , createuser)
authrouter.post("/login" , loginuser )
authrouter.put("/changepassword" , changepassword)
authrouter.post("/forgetpassword" , forgetpassword)



module.exports = {authrouter}
