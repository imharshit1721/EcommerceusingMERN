import React from 'react'
import { FaFilter } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { RxPencil2 } from "react-icons/rx";

export default function Orders() {
  return (
    <div>
        
                  <div className =  "mx-2 mt-4 rounded-[7px] border  border-zinc-300">
                                                                   
                                                                   {/*Header  */}
                                                                  <div className  =  "border bg-[#F1F5F9] border-zinc-300 p-4  px-3 flex justify-between"> 
                                                                       <div className  =  "text-[26px]  font-medium">
                                                                                     Order's List
                                                                       </div>                                 
                                
                                                                  </div>
                                                  
                                                                  {/* Header */}
                                                  
                                                  
                                                  
                                                  
                                                                  <table className  =  "w-full border border-zinc-300 p-3 px-5 " >
                                                                     <thead>
                                                                           <tr>
                                                                            <td className  = "px-6  py-3 font-medium " scope  = "col"> <button className = "bg-gradient-to-r from-[#6E55F0] via-[#774DEE] to-[#5769F3]  rounded-[8px] px-4  py-3 text-white font-bold">Delete</button> </td>
                                                                            <td className  = "px-6  py-3 font-medium"  scope  = "col">S. No</td>
                                                                            <td className  = "px-6  py-3 font-medium"  scope  ="col">Order Id</td> 
                                                                            <td className  = "px-6 py-3 font-medium"  scope  = "col">Name</td>  
                                                                            <td className  = "px-6  py-3 font-medium"  scope  = "col">Quantity</td>   
                                                                            <td className  =  "px-6  py-3 font-medium" scope  = "col" >Price</td>
                                                                            <td className  =  "px-6  py-3 font-medium"  scope  = "col">Date</td>  
                                                                            <td className  =  "px-6  py-3 font-medium"  scope  = "col">STATUS </td> 
                                                                            <td className  =  "px-6  py-3 font-medium"  scope  = "col">View </td>  
                                                                           
                                                  
                                                                           </tr>
                                                  
                                                                     </thead>
                                                  
                                                  
                                                                     <tbody>
                                                                          
                                                                            <tr className   = "my-[15px]">
                                                                                 <td className  = "px-6  py-3  py-3 text-start" ><input type  ="checkbox"></input></td>
                                                                                  <td className = "px-6 py-3  font-medium text-center">1</td> 
                                                                                  <td className  = "px-6 py-3 font-medium text-center">Frank01</td>
                                                                                  <td className  = "px-2 py-3 font-medium text-center">Roshan Chauruasia</td> 
                                                                                       <td className  = "px-6 py-3 font-medium text-center">2</td>   
                                                                                 <td className  = "px-2 py-3 font-medium text-center">₹ 3500</td>
                                                                               
                                                                                 <td className = "px-2 py-3 font-medium"> 
                                                                                    10/06/2024
                                                                                        </td>
                                                  
                                                                                 <td className  =  "px-6 py-3">
                                                                                    
                                                                                      <p className  = " text-gray-600 text-[20px] flex items-center justify-center">
                                                                                             Processing..
                                                                                      </p>
                                                  
                                                                                 </td>

                                                                                <td className  =  "px-6 py-3">
                                                                                      <button className  = "py-2 px-5 bg-[#F3F4F6] border border-gray-400 rounded-[28px]">View</button>
                                                                                    </td> 
                                                                            </tr>
          
          
                                                                         
          
          
                                                                             
                                                                              
                                                  
                                                                     </tbody>
                                                  
                                                                  </table>
                                                  
                                                               </div>


    </div>
  )
}
