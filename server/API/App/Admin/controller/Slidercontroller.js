
let  Slideradd  = (req , res)=>{
       
      let obj  = {
          "_status" :  true,
          "message" :  "Slider added view ok"
      }

      res.send(obj)
}



let  Sliderview  = (req , res)=>{
       
      let obj  = {
          "_status" :  true,
          "message" :  "Slider  view ok"

      }

      res.send(obj)
}


let  Sliderupdate  = (req , res)=>{
       
      let obj  = {
          "_status" :  true,
          "message" :  "Slider  update"

      }

      res.send(obj)
}


let  Sliderdelete  = (req , res)=>{
       
      let obj  = {
          "_status" :  true,
          "message" :  "Slider  delete"

      }

      res.send(obj)
}






module.exports = {Slideradd ,Sliderview , Sliderupdate , Sliderdelete}




