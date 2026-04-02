let obj  =  [


         {
              name  :  "harshit",
              age   :  26,
              course :  "mernstack",
              phone  :  { 
                     APPLE :  "iphone",
                     laptop : "dell",
                     tech  :  "react"
                }
         }
]

obj.map((element  ,index)=>{
         
                console.log(element.phone.tech)
         
})