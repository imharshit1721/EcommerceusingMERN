let express  = require("express")

let {Slideradd  ,Sliderview , Sliderupdate , Sliderdelete} = require("./controller/Slidercontroller")
let Sliderrouter = express.Router()



Sliderrouter.post("/add" , Slideradd)
Sliderrouter.get("/view" , Sliderview)
Sliderrouter.put("/update" , Sliderupdate)
Sliderrouter.delete("/delete" , Sliderdelete)










module.exports = {Sliderrouter}