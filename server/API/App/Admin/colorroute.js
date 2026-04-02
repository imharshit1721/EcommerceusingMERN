let express = require("express")
let colorrouter = express.Router()
let {colorview , colorAdd , colordelete , colorupdate , colorstatus}  = require("./controller/colorcontroller")


colorrouter.get("/view" , colorview)
colorrouter.post("/add" , colorAdd)
colorrouter.delete("/delete" ,colordelete)
colorrouter.put("/update" , colorupdate)
colorrouter.put("/changestatus" , colorstatus)


module.exports = {colorrouter} 
