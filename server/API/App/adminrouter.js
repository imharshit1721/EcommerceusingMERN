let express = require("express")

let adminrouter  = express.Router()

const {colorrouter} = require("./Admin/colorroute")
const {Materialroute} = require("./Admin/Materials")
const  {Sliderrouter} = require("./Admin/Slider")
const  {Countryrouter} = require("./Admin/Country")
const  {categoryrouter} = require("./Admin/categoryroute")
const {subcategoryrouter}  = require("./Admin/subcategoryroute")
const {subsubcategoryroute}  = require("./Admin/subsubcategoryroute")

adminrouter.use("/color" , colorrouter)
adminrouter.use("/material" , Materialroute)
adminrouter.use("/slider" , Sliderrouter)
adminrouter.use("/Country" , Countryrouter)
adminrouter.use("/category" , categoryrouter)
adminrouter.use("/subcategory" , subcategoryrouter)
adminrouter.use("/subsubcategory" , subsubcategoryroute)


module.exports = {adminrouter}
