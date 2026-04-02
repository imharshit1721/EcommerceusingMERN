import React from 'react'
import { FaFilter } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { RxPencil2 } from "react-icons/rx";

export default function Viewproduct() {
  return (
    <div>
      

         
                          <div className =  "mx-2 mt-4 rounded-[7px] border  border-zinc-300">
                                                         
                                                         {/*Header  */}
                                                        <div className  =  "border bg-[#F1F5F9] border-zinc-300 p-4  px-3 flex justify-between"> 
                                                             <div className  =  "text-[26px]  font-medium">
                                                                           Product items
                                                             </div>                                 
                      
                                                        </div>
                                        
                                                        {/* Header */}
                                        
                                        
                                        
                                        
                                                        <table className  =  "w-full border border-zinc-300 p-3 px-5 " >
                                                           <thead>
                                                                 <tr>
                                                                  <td className  = "px-6  py-3 font-medium " scope  = "col"> DELETE </td>
                                                                  <td className  = "px-6  py-3 font-medium"  scope  = "col">S. No</td>
                                                                  <td className  = "px-6  py-3 font-medium"  scope  ="col">Product Name</td> 
                                                                  <td className  = "px-2  py-3 font-medium"  scope  = "col">Description</td>  
                                                                  <td className  = "px-2  py-3 font-medium"  scope  = "col">Short Description</td>   
                                                                  <td className  =  "px-6  py-3 font-medium" scope  = "col" >Thumbnails</td>
                                                                  <td className  =  "px-6  py-3 font-medium"  scope  = "col">ACTION</td>  
                                                                  <td className  =  "px-6  py-3 font-medium"  scope  = "col">STATUS </td> 
                                                                 
                                        
                                                                 </tr>
                                        
                                                           </thead>
                                        
                                        
                                                           <tbody>
                                                                
                                                                  <tr className   = "my-[15px]">
                                                                       <td className  = "px-6  py-3  py-3 text-start" ><input type  ="checkbox"></input></td>
                                                                        <td className = "px-6 py-3  font-medium text-center">1</td> 
                                                                        <td className  = "px-6 py-3 font-medium text-center">Men's</td>
                                                                        <td className  = "px-2 py-3 font-medium text-center"><p className  = "line-clamp-1 w-[180px]">
                                                                          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum ipsa consequatur animi rerum at eveniet praesentium explicabo expedita assumenda voluptas maiores nobis,"
                                                                          </p></td> 
                                                                             <td className  = "px-6 py-3 font-medium text-center"><p className  = "line-clamp-1 w-[180px]">
                                                                          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum ipsa consequatur animi rerum at eveniet praesentium explicabo expedita assumenda voluptas maiores nobis,"
                                                                          </p></td>   
                                                                       <td className  = "px-2 py-3 font-medium text-center"><img src = "/thumbnail.png" className  = "rounded-[15px]" width  = {70}></img></td>
                                                                     
                                                                       <td className = "px-2 py-3 font-medium"> <div className  = "flex justify-center items-center">
                                                                                 <MdDelete  className = "text-red-500 w-[30px] h-[30px] p-1" />
                                                                                 <p className  = "p-1 text-gray-300"> | </p>
                                                                                <RxPencil2 className=' text-yellow-400 w-[30px] h-[30px] p-1'/> 



                                                                        </div></td>
                                        
                                                                       <td className  =  "px-6 py-3">
                                                                          
                                                                            <p className  = " text-gray-600 text-[20px] flex items-center justify-center">
                                                                                   Active
                                                                            </p>
                                        
                                                                       </td>
                                                                  </tr>


                                                                  <tr className   = "my-[15px]">
                                                                       <td className  = "px-6  py-3  py-3 text-start" ><input type  ="checkbox"></input></td>
                                                                        <td className = "px-6 py-3  font-medium text-center">2</td> 
                                                                        <td className  = "px-6 py-3 font-medium text-center">Men's</td>
                                                                        <td className  = "px-2 py-3 font-medium text-center"><p className  = "line-clamp-1 w-[180px]">
                                                                          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum ipsa consequatur animi rerum at eveniet praesentium explicabo expedita assumenda voluptas maiores nobis,"
                                                                          </p></td> 
                                                                             <td className  = "px-6 py-3 font-medium text-center"><p className  = "line-clamp-1 w-[180px]">
                                                                          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum ipsa consequatur animi rerum at eveniet praesentium explicabo expedita assumenda voluptas maiores nobis,"
                                                                          </p></td>   
                                                                       <td className  = "px-2 py-3 font-medium text-center"><img src = "/thumbnail.png" className  = "rounded-[15px]" width  = {70}></img></td>
                                                                     
                                                                       <td className = "px-2 py-3 font-medium"> <div className  = "flex justify-center items-center">
                                                                                 <MdDelete  className = "text-red-500 w-[30px] h-[30px] p-1" />
                                                                                 <p className  = "p-1 text-gray-300"> | </p>
                                                                                <RxPencil2 className=' text-yellow-400 w-[30px] h-[30px] p-1'/> 



                                                                        </div></td>
                                        
                                                                       <td className  =  "px-6 py-3">
                                                                          
                                                                            <p className  = " text-gray-600 text-[20px] flex items-center justify-center">
                                                                                   Active
                                                                            </p>
                                        
                                                                       </td>
                                                                  </tr> 

                                                                    <tr className   = "my-[15px]">
                                                                       <td className  = "px-6  py-3  py-3 text-start" ><input type  ="checkbox"></input></td>
                                                                        <td className = "px-6 py-3  font-medium text-center">3</td> 
                                                                        <td className  = "px-6 py-3 font-medium text-center">Men's</td>
                                                                        <td className  = "px-2 py-3 font-medium text-center"><p className  = "line-clamp-1 w-[180px]">
                                                                          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum ipsa consequatur animi rerum at eveniet praesentium explicabo expedita assumenda voluptas maiores nobis,"
                                                                          </p></td> 
                                                                             <td className  = "px-6 py-3 font-medium text-center"><p className  = "line-clamp-1 w-[180px]">
                                                                          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum ipsa consequatur animi rerum at eveniet praesentium explicabo expedita assumenda voluptas maiores nobis,"
                                                                          </p></td>   
                                                                       <td className  = "px-2 py-3 font-medium text-center"><img src = "/thumbnail.png" className  = "rounded-[15px]" width  = {70}></img></td>
                                                                     
                                                                       <td className = "px-2 py-3 font-medium"> <div className  = "flex justify-center items-center">
                                                                                 <MdDelete  className = "text-red-500 w-[30px] h-[30px] p-1" />
                                                                                 <p className  = "p-1 text-gray-300"> | </p>
                                                                                <RxPencil2 className=' text-yellow-400 w-[30px] h-[30px] p-1'/> 



                                                                        </div></td>
                                        
                                                                       <td className  =  "px-6 py-3">
                                                                          
                                                                            <p className  = " text-gray-600 text-[20px] flex items-center justify-center">
                                                                                   Active
                                                                            </p>
                                        
                                                                       </td>
                                                                  </tr>  


                                                               <tr className   = "my-[15px]">
                                                                       <td className  = "px-6  py-3  py-3 text-start" ><input type  ="checkbox"></input></td>
                                                                        <td className = "px-6 py-3  font-medium text-center">4</td> 
                                                                        <td className  = "px-6 py-3 font-medium text-center">Men's</td>
                                                                        <td className  = "px-2 py-3 font-medium text-center"><p className  = "line-clamp-1 w-[180px]">
                                                                          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum ipsa consequatur animi rerum at eveniet praesentium explicabo expedita assumenda voluptas maiores nobis,"
                                                                          </p></td> 
                                                                             <td className  = "px-6 py-3 font-medium text-center"><p className  = "line-clamp-1 w-[180px]">
                                                                          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum ipsa consequatur animi rerum at eveniet praesentium explicabo expedita assumenda voluptas maiores nobis,"
                                                                          </p></td>   
                                                                       <td className  = "px-2 py-3 font-medium text-center"><img src = "/thumbnail.png" className  = "rounded-[15px]" width  = {70}></img></td>
                                                                     
                                                                       <td className = "px-2 py-3 font-medium"> <div className  = "flex justify-center items-center">
                                                                                 <MdDelete  className = "text-red-500 w-[30px] h-[30px] p-1" />
                                                                                 <p className  = "p-1 text-gray-300"> | </p>
                                                                                <RxPencil2 className=' text-yellow-400 w-[30px] h-[30px] p-1'/> 



                                                                        </div></td>
                                        
                                                                       <td className  =  "px-6 py-3">
                                                                          
                                                                            <p className  = " text-gray-600 text-[20px] flex items-center justify-center">
                                                                                   Active
                                                                            </p>
                                        
                                                                       </td>
                                                                  </tr> 
                                        

                                                                   
                                                                    
                                        
                                                           </tbody>
                                        
                                                        </table>
                                        
                                                     </div>

       
    </div>
  )
}
