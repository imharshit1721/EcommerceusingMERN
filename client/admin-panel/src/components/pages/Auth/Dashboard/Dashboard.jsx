import React from 'react'
import { FaLongArrowAltDown } from "react-icons/fa";
import { BiDotsVertical } from "react-icons/bi";

export default function Dashboard() {
  return (
    <div className = "mx-3">
        {/* Dashboard */}
          <div className  = "grid grid-cols-3 gap-[15px] py-[20px]">
                  <Cards   color  = {"bg-[#5956D3]"}   value = {"6k"}    diffrence = {"-12.4%"}    type  =  "Users"/>
                  <Cards   color  = {"bg-[#2998FE]"}   value = {"6,200"} diffrence = {"40.9%"}     type  =  "Product"/>
                  <Cards   color  = {"bg-[#FCB01E]"}   value = {"2.49%"} diffrence = {"84.7%"}     type  =  "Category"/>
                  <Cards   color  = {"bg-[#E95353]"}   value = {"2.4k"}  diffrence = {"-23.6%"}    type  =  "Orders"/> 
          </div>
    </div>
  )
}



function Cards({color , value , diffrence ,  type}){
      //  let  {color , value  ,  diffrence , type} = data;

     
       
     return(
    <div className  =  {`${color} h-[200px] py-[17px] px-[14px]  rounded-[5px]`}> 
       
      <div className  =  "flex justify-between">
           <div className  = "flex gap-[10px] ">
            <p className  = "font-bold text-[25px] text-white "> {value} </p>
            <span className  = "flex text-[18px] text-white mt-2">({diffrence} <FaLongArrowAltDown className = "mt-1" />)</span> 
            </div>  
             <BiDotsVertical className  =  "text-[25px] text-white mt-2" />           
      </div>
      
       <h1 className   = "text-[25px] text-white font-medium">{type}</h1>
      
    </div>

     )
     
}