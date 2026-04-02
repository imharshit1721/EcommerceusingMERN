let express  = require("express")

let {Materialview ,Materialadd , Materialchange , Materialdelete , Materialstatus , Materialsingledata} = require("./controller/materialcontroller") 

let Materialroute  =  express.Router()



Materialroute.get("/view",     Materialview)
Materialroute.post("/Add",    Materialadd)
Materialroute.put("/update/:id", Materialchange)
Materialroute.get("/singledata/:id" , Materialsingledata)
Materialroute.delete("/delete",  Materialdelete)
Materialroute.put("/statusupdate", Materialstatus)


module.exports = {Materialroute}

