import React from 'react'

export default function Footer() {
  return (
    <div className  = "w-[97%] mx-auto  absolute left-0  mt-[35px]">
          {/* footer */}
         <hr className  = "bg-zinc-300 border-b  border-zinc-300"/>

         <div className  =  "my-[20px] mx-[10px] flex items-centers justify-between">

               <p className  = "text-[14px] ">2026 WsCube Tech<span>&trade;</span>. All Rights Reserved </p>

               <p className  = "text-silver-300 ">Design By <span className = "text-[#2563EB]">WsCubeTech</span></p>

         </div>
    </div>
  )
}
