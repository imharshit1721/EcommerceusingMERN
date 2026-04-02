import React from 'react'
import { ChromePicker } from 'react-color'
// import { ToastContainer, toast } from 'react-toastify';
// import "react-toastify/dist/ReactToastify.css";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import { useNavigate } from "react-router";



// const navigate = useNavigate();

// import { useNavigate } from "react-router-dom";


import axios from 'axios' 
import { useState } from 'react'

export default function Addcolor() {
       
      let apiURL  = import.meta.env.VITE_APIRASURL
      let [color , setcolor] = useState("#000")
      let HandleSubmit = (e)=>{
          // console.log(e.target)
        e.preventDefault()

           let obj = {
              colorName  :  e.target.colorname.value,
              colorcode  :   color,
              order      :   e.target.order.value
           }
                       
           axios.post(`${apiURL}/color/add` , obj)
           .then((res)=> res.data)
           .then((finalres)=>{
                 console.log(finalres)
                 e.target.reset()
                if(finalres._status){

                    iziToast.success({
                    title: "Success",
                    message: finalres.message,
                    position: "topRight",
                });

                setTimeout(()=>{
                    navigate('/color/View')
                },2000)

                }

                else{

                    iziToast.error({
                    title: "error",
                    message: finalres.message,
                    position: "topRight",
                });

                }
              
        })
          
      }

  return (
      
    <div className  = "">
        {/* <ToastContainer/> */}
         <form className  =  "w-[96%]  mx-5 mt-5 border border-zinc-400 rounded-[10px] pb-[30px]"
            onSubmit = {HandleSubmit}
         >

            <div className =  "py-5 px-3 bg-[#F1F5F9] flex justify-between rounded-[10px]">
                 <p className = "font-medium text-[20px] ">Add Colors</p>
                 
            </div>
            <div className  =  "mt-5">
                <label className  = "px-4 text-[20px] mb-[3px] mx-1">color Name</label>
                 <div className  =  "">
                           <input className  = "w-[95%] border border-silver-300  rounded-[10px] p-4  text-silver-300 mx-4 mb-3" 
                           
                           type  = "text"
                           name  = "colorname"
                            placeholder  =  "Enter Color Name "/>
                  </div>

            </div>


        <div className  = "flex gap-[30px] items-center ">     
          <ChromePicker
           className  =  "mx-4"
            color = {color} 
       
            onChange = {(event)=>setcolor(event.hex)}
          >

           
          </ChromePicker>
            
            <div className  =  {`h-[60px] w-[80px] mx-4 mt-[10px] rounded-[15px] mb-[20px]  bg-[${color}] `}

             style={{ backgroundColor: color }}
           > 
                 
           </div>
         </div>  

         <div className  =  "mt-[30px] w-[100%] mb-[40px] flex flex-col  mb-[50px]">
              
                <label className = "font-bold text-[18px] m-3"> Order</label>

                <input  placeholder  =  "Enter Order" className  = "w-[98%] mx-auto p-3 border border-gray-500 rounded-[12px]" 
                 name  = "order"
                type  = "number" ></input>


         </div>



         <button className  = "px-5 py-3 bg-[#6B21A8] text-white m-5 font-bold rounded-[14px]">Add Color</button>

                                      
           </form>
    </div>
  )
}
