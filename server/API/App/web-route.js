const express  = require("express")
const webrouter = express.Router()

let {authrouter} = require("./Web/authroute")


webrouter.use("/user" , authrouter)

module.exports  = {webrouter}


