const mongoose = require('mongoose');
let express =  require("express")
require("dotenv").config()
// let app = express()
let cors  = require("cors")
let app = express()
app.use(express.json())
app.use(cors())
const {adminrouter} = require("./App/adminrouter")
const {webrouter} = require("./App/web-route")


// subsubcategories
app.use("/admin" , adminrouter)
app.use('/uploads/categories' , express.static("uploads/categories"))
app.use('/uploads/subcategories' , express.static("uploads/subcategories"))
app.use('/uploads/subsubcategories' , express.static("uploads/subsubcategories"))

app.use("/web-api" , webrouter)



mongoose.connect(`mongodb://127.0.0.1:27017/${process.env.DBNAME}`)
.then((res)=>{
app.listen(process.env.port  || 8000 , ()=>{
       console.log("Server start")
})


})










