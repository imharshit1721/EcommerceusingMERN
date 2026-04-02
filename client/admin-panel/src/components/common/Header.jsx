import React from 'react'
import { FaBars } from "react-icons/fa";
import { Link } from 'react-router';

export default function Header() {
  return (
    <div>
         <div className  = "flex my-[8px] items-center mx-[20px] justify-between ">
           <div className  = "flex gap-[20px] items-center">
                      <FaBars className  = "text-[23px] text-zinc-[300] cursor-pointer" />
                      <p className = "text-[22px] text-zinc-400 f-[bold] cursor-pointer"> Dashboard</p>               
           </div>

           <figure className  = "h-[60px] w-[60px]">
                   <img src = "userprofile.jpeg" className  = "h-full w-full rounded-full object-cover"/>

           </figure>

         </div>

         <hr className  = "bg-zinc-300 border-b  border-zinc-300"/>

         <div className = "my-[8px] mx-[20px]">
                
                <Link to = {"/dashboard"}> <p className  = "text-[20px] cursor-pointer">Home / Dashboard</p>  </Link> 
         </div>

         
         <hr className  = "bg-zinc-300 border-b  border-zinc-300"/>
    </div> 
  )
}
