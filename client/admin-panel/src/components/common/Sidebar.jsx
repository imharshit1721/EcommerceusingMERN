import React, { useState } from 'react'
import { RiDashboard3Fill } from "react-icons/ri";
import { FaUser } from "react-icons/fa";
import { IoIosArrowDropdown } from "react-icons/io";
import { FaBullseye } from "react-icons/fa";
import { use } from 'react';
import { LuMessageSquareText } from "react-icons/lu";
import { MdInvertColors } from "react-icons/md";
import { FaExpandArrowsAlt } from "react-icons/fa";
import { FaBarsStaggered } from "react-icons/fa6";
import { FaShoppingBag } from "react-icons/fa";
import { CiTimer } from "react-icons/ci";
import { LuSquarePen } from "react-icons/lu";
import { FaSlidersH } from "react-icons/fa";
import { FaLocationArrow } from "react-icons/fa6";
import { FaUserEdit } from "react-icons/fa";
import { FcFaq } from "react-icons/fc";
import { LuStickyNote } from "react-icons/lu";
import { Link, BrowserRouter , Routes, Route  } from 'react-router';

// import { useState } from 'react';

export default function Sidebar() {

                 
      
      let [blockopen , setblockopen] = useState('')

 
    console.log(blockopen)
  return (
    <div>
         {/* sidebar */}
         <div className  = 'h-screen w-[100%] bg-[#F9FAFB] overflow-y-scroll'>
          <div className  = "p-4 cursor-pointer">
            <img src = "logo1.svg" alt = "wscubetech-logo"/>
          </div>  
            <hr/>
 
              <Link 
              to = {"/dashboard"}>
                <h2 className = "mt-10 mx-[16px] flex items-center flex-start gap-[16px] text-[15px] font-medium cursor-pointer"><RiDashboard3Fill className  = "text-[20px] cursor-pointer"/> Dashboard </h2>
              </Link>
                  <ul className  = "mt-[30px] mx-[10px] flex flex-col gap-[15px]">

                      <li>
                        <div id='user' className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                        //  onClick = {(e)=>setuserdropdown(!userdropdown)}
                        onClick =  {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                            // 
                        
                        >
                             {/* {console.log(blockopen)} */}
                          <div className  = "flex items-center gap-[10px]">
                               <FaUser />
                               <p className = "text-[17px] font-medium">Users</p>
                          </div>
                                
                          <IoIosArrowDropdown className  = "text-[18px]"/>
                        </div>  
                           
                        <Link 
                          to = {"/viewuser"}
                        >
                          <div className = {`${blockopen=='user' ? '' : 'hidden'} rounded-[7px] mx-[1px] flex flex-start  gap-[23px] items-center px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                            <FaBullseye />
                            <p className = "text-[13px] font-medium">View User</p>

                          </div>
                        </Link>  
                                   
                      </li>
                       
                      <li>
                        <div id='enquiry' className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                        //  onClick = {()=>setenquirydropdown(!enquirydropdown)}
                        onClick={(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                               <LuMessageSquareText />
                              <p className = "text-[17px] font-medium">Enquirys</p>
                          </div>
                                
                          <IoIosArrowDropdown className  = "text-[18px]"/>
                        </div>  

                          <div className = {`${blockopen=='enquiry' ? '' : 'hidden'} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer gap-[10px] `}>
                            <Link to = {"/contactenquiry"}>
                            <div className  = "flex flex-start item-center gap-[10px] mb-[4px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Contact Enquiry </p>
                           </div> 
                           </Link>
                            <Link
                              to = {"/newsletter"}
                            >
                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">Newsletter</p>
                           </div> 
                          </Link> 


                          </div>
                                   
                      </li>
                          
                      <li >
                        <div id = "color" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                               <MdInvertColors className  = "w-4 h-4 text-gray-500" />
                              <p className = "text-[17px] font-medium">Colors</p>
                          </div>
                                
                          <IoIosArrowDropdown className  = "text-[18px]"/>
                        </div>  
                    
                          <div className = {`${blockopen != "color" ? "hidden" : "block" } w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                          <Link
                            to = {"/color/Add"}  
                          > 
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye /> 
                            <p className = "text-[14px] font-medium ">Add Color</p>
                           </div> 
                        </Link> 
                           <Link  to = {"/color/View"}>
                         
                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View Color</p>
                           </div> 
                          </Link> 


                          </div>
                                   
                      </li>
                           
                      <li>
                        <div id  = "AddMaterial" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                          onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                               <FaExpandArrowsAlt className="w-4 h-4 text-gray-500" />
                              <p className = "text-[17px] font-medium">Materials</p>
                          </div>
                                
                          <IoIosArrowDropdown className  = "text-[18px]"/>
                        </div>  

                          <div className = {`${blockopen == "AddMaterial" ? "block" : "hidden"} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                          <Link to = {"/Materials/Add"}>
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Add Material</p>
                           </div> 
                          </Link> 

                           <Link to = {"/Materials/View"}>
                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View Material</p>
                           </div> 
                           </Link>


                          </div>
                                   
                      </li> 
                                   
                      <li>
                        <div id  = "ParentCategory" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          
                          <div className  = "flex items-center gap-[10px]">
                               <FaBarsStaggered className="w-4 h-4 text-gray-500" />
                              <p className = "text-[17px] font-medium">Parent Category</p>
                          </div>

                       
                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  

                          <div className = {`${blockopen != "ParentCategory" ?  "hidden" : ""} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                            <Link to = {"/Parentcategory/Add"}>
                            <div className  = "flex flex-start item-center gap-[10px]">
                              <FaBullseye />
                            <p className = "text-[14px] font-medium ">Add Category</p>
                           </div> 
                          </Link> 

                          <Link to = {"/Parentcategory/View"}>

                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View Category</p>
                           </div> 
                          </Link> 


                          </div>
                                   
                      </li> 

                      <li>
                        <div id  = "SubCategory" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >

                      
                          <div className  = "flex items-center gap-[10px]">
                               <FaBarsStaggered className="w-4 h-4 text-gray-500" />
                              <p className = "text-[17px] font-medium">Sub Category</p>
                          </div>
                      
                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  

                          <div className = {`${blockopen == "SubCategory" ? "block" : "hidden"} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                              <Link to = {"/Subcategory/Add"}>
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Add Category</p>
                           </div> 
                            </Link>  
                            <Link to = {"/Subcategory/View"}>
                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View Category</p>
                           </div> 

                          </Link> 


                          </div>
                                   
                      </li> 

                       <li>
                        <div id = "SubSubcategory" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                          onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                               <FaBarsStaggered className="w-4 h-4 text-gray-500" />
                              <p className = "text-[17px] font-medium">Sub Sub Category</p>
                          </div>
                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  

                          <div className = {`${blockopen == "SubSubcategory" ? "block" : "hidden"} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                         <Link to = {"SubSubcategory/Add"}>
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Add Category</p>
                           </div> 
                          </Link>

                          <Link to = {"SubSubcategory/View"}>
                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View Category</p>
                           </div> 
                          </Link> 


                          </div>
                                   
                      </li> 

                      <li >
                        <div id  = "Products" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                               <FaShoppingBag />
                              <p className = "text-[17px] font-medium">Products</p>
                          </div>
                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  

                          <div className = {`${blockopen == "Products" ? "block" : "hidden"} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                           <Link to = {"Product/Add"}>
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Add Product</p>
                           </div> 
                          </Link>  

                            <Link to = {"Product/View"}>
                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View Product</p>
                           </div> 
                           </Link>


                          </div>
                                   
                      </li> 
                      
                      <li>
                        <div id = "WhyChooseUs" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                               <CiTimer  className = "font-bold text-[28px] w-5 h-5" />
                              <p className = "text-[17px] font-medium">why choose us?</p>
                          </div>
                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  

                          <div className = {`${blockopen == "WhyChooseUs" ? "block" : "hidden"} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                           <Link to = "Whychooseus/Add"> 
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Add why choose us</p>
                           </div>
                          </Link>  
                         <Link to = "Whychooseus/View"> 
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View why choose us</p>
                           </div> 
                          </Link> 


                          </div>
                                   
                      </li> 

                      <li>
                        <div  id  = "orders" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                                <LuSquarePen />
                              <p className = "text-[17px] font-medium">orders</p>
                          </div>                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  

                          <div className = {`${blockopen == "orders" ? "block" : "hidden"} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                          <Link to = {"Orders/Orders"}>  
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Orders</p>
                           </div> 
                         </Link>  

                         


                          </div>
                                   
                      </li> 

                              
                      <li>
                        <div id  = "Sliders" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         onClick = {(e)=>setblockopen(blockopen  == e.target.id  ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                              <FaSlidersH />
                              <p className = "text-[17px] font-medium">Sliders</p>
                          </div>
                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  
                        
                          <div className = {`${blockopen == "Sliders" ? "block" : "hidden"} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                          <Link to = {"Sliders/Add"}>
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Add Sliders</p>
                           </div> 
                         </Link>   
                         <Link to = {"Sliders/View"}>

                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View Sliders</p>
                           </div> 
                          </Link>  


                          </div>
                                   
                      </li> 

                      <li>
                        <div  id  = "Country" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                              <FaUserEdit />
                              <p className = "text-[17px] font-medium">Country</p>
                          </div>
                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  

                          <div className = {`${blockopen == "Country" ? "block" : "hidden"} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                           <Link to = {"Country/Add"}> 
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Add Country</p>
                           </div> 
                          </Link> 

                          <Link to = {"Country/View"}>

                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View Country</p>
                           </div> 
                          </Link> 


                          </div>
                                   
                      </li> 


                        <li>
                        <div  id  = "testimonial" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                              <FaUserEdit />
                              <p className = "text-[17px] font-medium">Testimonials</p>
                          </div>
                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  
    
                          <div className = {`${blockopen == "testimonial" ? "block" : "hidden"} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                           <Link to = {"Testimonial/Add"}>
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Add Testimonial</p>
                           </div> 
                          </Link>

                             <Link to = {"Testimonial/View"}>
                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View Testimonial</p>
                           </div> 
                          </Link> 


                          </div>
                                   
                      </li> 
                      
                        <li>
                        <div id  = "Faq" className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         onClick = {(e)=>setblockopen(blockopen == e.target.id ? "" : e.target.id)}
                        >
                          <div className  = "flex items-center gap-[10px]">
                               <FcFaq />
                              <p className = "text-[17px] font-medium">Faq</p>
                          </div>
                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  

                          <div className = {`${blockopen == "Faq" ? "block" : "hidden"} w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                            <Link to = {"Faqs/Add"}>
                            <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium ">Add Faq</p>
                           </div> 
                          </Link>

                          <Link to = {"Faqs/View"}> 

                           <div className  = "flex flex-start item-center gap-[10px]">
                            <FaBullseye />
                            <p className = "text-[14px] font-medium">View Faq</p>
                           </div> 

                          </Link> 


                          </div>
                                   
                      </li> 
              
                        <li>
                        <div className = "rounded-[7px] flex justify-between items-center p-3 hover:bg-[#E5E7EB] cursor-pointer mb-[2px]"
                         
                        >
                          <div className  = "flex items-center gap-[10px]">
                               <LuStickyNote />

                              <p className = "text-[17px] font-medium">Terms and Condition</p>
                          </div>
                                
                          <IoIosArrowDropdown  className  = "text-[18px]"/>
                        </div>  

                          <div className = {` w-[100%]  gap-[10px] rounded-[7px] mx-[1px] flex flex-col   gap-[23px] item-start justify-center ms-[2px] px-3 py-3 mt-[2px] hover:bg-[#E5E7EB] cursor-pointer`}>
                         
                          </div>
                                   
                      </li> 


                            
                            

                  </ul>

        
         </div>
    </div>
  )
}
