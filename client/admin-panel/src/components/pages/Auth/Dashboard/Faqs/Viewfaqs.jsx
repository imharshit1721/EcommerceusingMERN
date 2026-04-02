import React from 'react'
import { FaFilter } from "react-icons/fa";
import { FaPen } from "react-icons/fa";

export default function Viewfaqs() {
  return (
    <div>
      
                 <div className =  "mx-2 mt-4 rounded-[7px] border  border-zinc-300">
                                                        
                                                        {/*Header  */}
                                                       <div className  =  "border bg-[#F1F5F9] border-zinc-300 p-4  px-3 flex justify-between"> 
                                                            <div className  =  "text-[26px]  font-medium">
                                                                             View Country
                                                            </div>
                                       
                                                            <div className  =  "flex gap-2"> 
                                                                      
                                                                       <button className =  "bg-blue-800 p-3 rounded-[7px] text-white">
                                                                               <FaFilter />
                                                                       </button>
                                       
                                                                       <button className  = "bg-[#166534] text-white p-3 px-5 font-bold rounded-[7px]">
                                                                                  Change Status
                                                                       </button>
                                       
                                                                       <button className  =  "bg-red-800 text-white px-5 p-3 font-bold rounded-[7px]"> 
                                                                                    Delete
                                                                       </button>
                                                            </div>
                                       
                                                       </div>
                                       
                                                       {/* Header */}
                                       
                                       
                                       
                                       
                                                       <table className  =  "border border-zinc-300 p-3 px-5 w-full" >
                                                          <thead>
                                                                <tr className  = "my-[15px]">
                                                                 <td className  ="pe-[10px] ps-[10px] py-3 text-start" rowSpan={20}>
                                                                   <div className  = "flex gap-[30px] text-[15px]">
                                                                   <input type  = "checkbox" className  = "text-[25px] p-[20px]"></input>
                                                                   <label className = "font-medium ">QUESTION</label>
                                                                   </div> 
                                                                 </td>
                                                                          <td className="  py-2 font-medium" rowSpan={1}>ANSWER</td>
                                                                   <td className = " p-3 py-2 font-medium" rowSpan={1}>ORDER</td>
                                                                   
                                                                   <td className=" px-3 py-2 font-medium" rowSpan={1}>STATUS </td> 
                                                                   <td className=" px-3 py-2 font-medium" rowSpan={1}>ACTION</td>  
                                       
                                                                </tr>
                                       
                                                          </thead>
                                       
                                       
                                                          <tbody>
                                                               
                                                                 <tr className   = "my-[15px]">
                                                                      <th className  = "px-2 py-4 text-start" >
                                       
                                                                       <div className = "flex gap-[30px]">
                                                                          <input type  ="checkbox"></input>
                                                                          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
                                       
                                                                       </div>
                                       
                                                                      </th>
                                                                      <td  className  = "py-4  px-6 mr-10 text-gray-500 text-[14px]">
                                                                         
                                                                       Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                                                        Repudiandae adipisci explicabo molestias possimus quidem 
                                                                        obcaecati deserunt vel, officiis, nobis facilis earum quaerat 
                                                                        aut esse consequuntur ab praesentium eius suscipit natus!  
                                                                           
                                                                        

                                                                      </td>

                                                                      <td className  = "py-4 font-medium px-6 ms-3">1</td>
                                                                      {/* <td className = " py-2 font-medium">9876543210</td> */}
                                                                      <td className = "py-4 px-6 font-medium">
                                                                            
                                                                             <button className   = "bg-[#1CB554] text-white p-4 px-6 rounded-[7px]">
                                                                                         Active
                                                                             </button>                                
                                                                      </td>
                                       
                                                                      <td className  =  "mx-4  py-1">
                                                                         
                                                                           <div className  = "bg-blue-800 rounded-[50%] w-[45%]  ms-5 px-2 py-3 text-white flex items-center justify-center">
                                                                                  <FaPen />
                                                                           </div>
                                       
                                                                      </td>
                                                                 </tr>
          
          
          
                                                              <tr className   = "my-[15px]">
                                                                      <th className  = "px-2 py-4 text-start" >
                                       
                                                                       <div className = "flex gap-[30px]">
                                                                          <input type  ="checkbox"></input>
                                                                          <label> Neil Sims</label>
                                       
                                                                       </div>
                                       
                                                                      </th>

                                             <td  className  = "py-4 px-6 mr-10 text-gray-500 text-[14px]">
                                                                         
                                                                         
                                                                         adipisicing elit. Repudiandae adipisci 
                                                                         explicabo molestias possimus quidem obcaecati
                                                                          deserunt vel, officiis, nobis facilis earum 
                                                                          quaerat aut esse consequuntur ab praesentium 
                                                                          eius suscipit natus!

                                           </td>

                                                                      <td className  = "py-4 font-medium px-6 ms-3">1</td>
                                                                      {/* <td className = " py-2 font-medium">9876543210</td> */}
                                                                      <td className = "py-4 px-6 font-medium">
                                                                            
                                                                             <button className   = "bg-red-600 text-white p-4 px-5 rounded-[7px]">
                                                                                         Deactive
                                                                             </button>                                
                                                                      </td>
                                       
                                                                      <td className  =  "py-1 mx-4 ">
                                                                         
                                                                           <div className  = "bg-blue-800 rounded-[50%] w-[45%] ms-5 px-2 py-3 text-white flex items-center justify-center">
                                                                                  <FaPen />
                                                                           </div>
                                       
                                                                      </td>
                                                                 </tr>
                                             
                                       
                                       
                                                      
                                                                  
                                                                   
                                       
                                                          </tbody>
                                       
                                                       </table>
                                       
                                                    </div>

    </div>
  )
}
