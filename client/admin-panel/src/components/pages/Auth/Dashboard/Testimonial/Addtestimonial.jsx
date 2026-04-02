import React from 'react'
import { useState } from 'react'
import { IoIosCloseCircleOutline } from "react-icons/io";

export default function Addtestimonial() {

                 
    let imgDef = "/noimgpreview.jpg"
        let [imagepreview  ,setimgpreview] = useState(imgDef)
        let [categoryerr , setcaterr] = useState(true)
        let [ordererr , setordererr] = useState(true)
        let [catimgerr , setcatimgerr] = useState(true)
        let [categoryval , setcatval] = useState("")
        let [orderval , setorderval] = useState("")
        let [catimgval , setcatimgval] = useState("")
       
  
  
          let categoryform = ((e)=>{
            e.preventDefault()  
            
            if(categoryval  == ""){
                 setcaterr(false)
            }
                  
            if(orderval  == ""){
                 setordererr(false) 
            }
            
            if(imagepreview   == imgDef){
                 setcatimgerr(false)
            }
        
        })  
  
  return (
    <div>
        
             
               <form className  =  "w-[96%]  mx-5 mt-5 border border-zinc-400 rounded-[10px] pb-[30px]"
                           onSubmit = {(e)=>categoryform(e)}
                       >
                                 <div className =  "py-5 px-3 bg-[#F1F5F9] flex justify-between rounded-[10px]">
                                   
                                        <p className = "font-medium text-[20px] ">Add Slider</p>
             
                                 </div>
             
                                     <div className  = "flex  flex-wrap">
                                          
                                            <div className  = "basis-[28%] p-4">
                                               <input  className  = "mb-[20px]"  type = "file"  name  = "catimage" 
                                                onChange={(e) => setimgpreview(URL.createObjectURL(e.target.files[0]))} 
                                                />
                                               <label className =  "font-bold text-[20px]">Category image</label>
                                               <div className  =  "relative">
                                               <img  src = {imagepreview} className  = "w-[300px] h-[250px] mt-[10px]"/>
                                               <IoIosCloseCircleOutline  className = {`absolute top-[-8px] right-[-6px] ${imagepreview == imgDef ? "hidden" : ""}` } 
                                                  onClick = {()=>{setimgpreview(imgDef)}}
                                               />
                                                    <p className = {`text-red-500 ${catimgerr ? "hidden" : ""}`}>Category image is required</p> 
             
                                               
                                               </div> 
                                               <button className  = "px-5 py-3 mt-[80px] bg-[#6B21A8] text-white m-5 font-bold rounded-[14px]">Add Testimonial</button>
             
                                            </div>
             
                                            <div className  = "basis-[65%] mt-[20px]">
                                                  
                                                    <div className  = "mb-[15px]">
                                                      <div className  = "mb-[10px]">
                                                      <label className =  "font-bold text-[18px]">Name</label>
                                                       </div> 
             
                                                      <input type  = "input" 
                                                      placeholder = " Name" 
                                                      name  = "category"
             
                                                      value  = {categoryval}
             
                                                      onChange = {(e)=>{
                                                           setcatval(e.target.value)
                                                      }}
             
                                                      
                                                         
                                                      className  = "w-full p-2 border border-gray-300 rounded-[10px]" /> 
                                                      <p className = {`text-red-500 ${categoryerr ? "hidden" : ""}`}>Category name is required</p>
             
                                                    </div>
             
             
                                                       <div>
                                                      <div className  = "mb-[10px]">
                                                      <label className =  "font-bold text-[18px]">Order</label>
                                                       </div> 
             
                                                      <input type  = "input"
                                                         placeholder = "Order"
                                                         name  = "order" 
                                                         value  = {orderval}
                                                       onChange = {(e)=>{setorderval(e.target.value)}}
             
                                                         className  = "w-full p-2 border border-gray-300 rounded-[10px]" /> 
                                                      <p className = {`text-red-500 ${ordererr ? 'hidden' : 'false' }`}>Category name is required</p>
                                                    </div>


                                                          <div className  = "mt-[15px]">
                                                         
                                                        <div className   = "mb-[10px]">
                                                          <label className =  "font-bold text-[18px]">Designation</label>
                                                       </div>

                                                         <div className = "w-full  ">

                                                            <input type  =  "number" name = "Designation" className  = "w-full p-2  border   border-gray-300 rounded-[10px]"/>
                                                               

                                                         </div>
                                                          

                                                       </div>



                                                       <div className  = "mt-[15px]">
                                                         
                                                        <div className   = "mb-[10px]">
                                                          <label className =  "font-bold text-[18px]">Rating</label>
                                                       </div>

                                                         <div className = "w-full  ">

                                                            <input type  =  "number" name = "Rating" className  = "w-full p-2  border   border-gray-300 rounded-[10px]"/>
                                                               

                                                         </div>
                                                          

                                                       </div>


                                                    <div className  = "mt-[15px]">

                                                       <div className   = "mb-[10px]">
                                                          <label className =  "font-bold text-[18px]">Message</label>

                                                       </div>

                                                       <textarea className = "w-full p-2 border border-gray-300 rounded-[10px]">
                                                          

                                                       </textarea>


                                                    </div>
             
             
                                 
             
                                            </div>
             
                                         </div>
             
             
                       </form>
                         



    </div>
  )
}
