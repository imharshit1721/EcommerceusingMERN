import React, { useState } from 'react'
import { IoMdCloseCircleOutline } from "react-icons/io";

export default function Addproduct() {

        let imgDef = "/noimgpreview.jpg"
        let [prodimg , setprodimg] = useState(imgDef)
        let [taskimg , settaskimg] = useState(imgDef) 
        let [glryimg , setglryimg] = useState(imgDef)  
       
   
  return (
    <div>
         
            <div className  = "m-3">
               
                  <div className  = "flex  flex-wrap items-start">

                        <div className  = "basis-[30%] pr-3 flex flex-col">

                          <div className  = "mb-[10px]">
                            <label className  = "text-[17px] font-bold mb-[2px]">Product image</label> <br/>
                            

                             <input type = "file" 
                               
                              onChange = {(e)=>{
                                   setprodimg(URL.createObjectURL(e.target.files[0]))      
                              }}
                             /> 
                             
                            <div className  = "relative">
                              <IoMdCloseCircleOutline className  =  {`absolute cursor-pointer ${prodimg  == imgDef ? "hidden" : "block"} `}
                                onClick  = {()=>{setprodimg(imgDef)}}             
                              />
                             <img src  = {prodimg}  className  = {`w-[300px] h-[220px] mt-[10px] border-2 border-gray-300 `}>
           
                               
                             </img>
                            </div>  

                               

                          </div>


                           <div className  = "mb-[10px]">
                            <label className  = "text-[17px] font-bold mb-[2px]">Task image</label> <br/>
                            

                             <input type = "file" 
                               
                              onChange = {(e)=>{
                                   settaskimg(URL.createObjectURL(e.target.files[0]))      
                              }}
                             /> 
                             
                            <div className  = "relative">
                              <IoMdCloseCircleOutline className  =  {`absolute cursorpointer ${taskimg  === imgDef ? "hidden" : ""} `}
                                onClick  = {()=>settaskimg(imgDef)}
                              />
                             <img src  = {taskimg}  className  = {`w-[300px] h-[220px] mt-[10px] border-2 border-gray-300 `}>
                               
                               
                             </img>
                            </div>  

                               

                          </div> 


                            <div className  = "mb-[10px]">
                            <label className  = "text-[17px] font-bold mb-[2px]">Gallery image</label> <br/>
                            

                             <input type = "file" 
                               
                              onChange = {(e)=>{
                                   setglryimg(URL.createObjectURL(e.target.files[0]))      
                              }}
                             /> 
                             
                            <div className  = "relative">
                              <IoMdCloseCircleOutline className  =  {`absolute cursorpointer ${glryimg  === imgDef ? "hidden" : ""} `}
                                onClick  = {()=> setglryimg(imgDef)}
                              />
                             <img src  = {glryimg}  className  = {`w-[300px] h-[220px] mt-[10px] border-2 border-gray-300 `}>
                               
                               
                             </img>
                            </div>  

                               

                          </div>  
                           
                        </div>    


                        <div className = "me-[14px]  basis-auto" >
                                 <div className  = "flex mb-[14px]">

                                    <div className  =  "px-3 w-[350px]">

                                        <label className  = "text-[15px] font-bold">Product Name</label> <br/>
                                        <input className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[100%]" placeholder  = "Product Name"></input>

                                    </div>
                                        
                                 <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">Select Parent Category</label> <br/>
                                    <select className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[300px]">
                                      <option value  = "Nothing Selected">Nothing Selected</option>
                                      <option value  = "Mobile phone">Mobile Phones</option> 
                                       <option value  = "Laptops">Laptops</option> 
                                       <option value  = "Mens's wear">Mens's Wear</option> 
                                        <option value  = "Womens's wear">Womens's Wear</option>  
                                    </select>
                                  </div>  

                                 </div>


                                 <div className  = "flex mb-[14px]">

                                  
                                        
                                 <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">Select Sub Category</label> <br/>
                                    <select className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[300px]">
                                      <option value  = "Nothing Selected">Nothing Selected</option>
                                      <option value  = "Mobile phone">Mobile Phones</option> 
                                       <option value  = "Laptops">Laptops</option> 
                                       <option value  = "Mens's wear">Mens's Wear</option> 
                                        <option value  = "Womens's wear">Womens's Wear</option>  
                                    </select>
                                 </div>  

                                    <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">Select Sub Sub Category</label> <br/>
                                    <select className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[300px]">
                                      <option value  = "Nothing Selected">Nothing Selected</option>
                                      <option value  = "Mobile phone">Mobile Phones</option> 
                                       <option value  = "Laptops">Laptops</option> 
                                       <option value  = "Mens's wear">Mens's Wear</option> 
                                        <option value  = "Womens's wear">Womens's Wear</option>  
                                    </select>
                                 </div>   

                                 </div>   

                                   <div className  = "flex mb-[14px]">
                  
                                    <div className = "px-3 w-[350px]">
                                    <label className  = "text-[15px] font-bold">Select Material</label> <br/>
                                    <select className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[300px]">
                                      <option value  = "Nothing selected">Nothin Selected</option>
                                       <option value  = "Neem">Neem</option> 
                                       <option value  = "Babul">Babul</option> 
                                       <option value  = "Neem">Neem</option> 
                                       <option value  = "Babul">Babul</option> 
                                       <option value  = "Neem">Neem</option> 
                                       <option value  = "Babul">Babul</option> 
                                       <option value  = "Neem">Neem</option> 
                                       <option value  = "Babul">Babul</option>  
                                      
                                    </select>
                                 </div>   

                                     <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">Select Color</label> <br/>
                                    <select className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[300px]">
                                      <option value  = "Nothing Selected">Nothing Selected</option>
                                      <option value  = "Red">Red</option> 
                                       <option value  = "Blue">Blue</option> 
                                       <option value  = "Green">Green</option> 
                                        <option value  = "Gray">Gray</option>  
                                    </select>
                                 </div>  

                                 </div>     


                                <div className  = "flex mb-[14px]">
                  
                                    <div className = "px-3 w-[350px]">
                                    <label className  = "text-[15px] font-bold">Select Product Type</label> <br/>
                                    <select className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[300px]">
                                      <option value  = "Nothing selected">Nothin Selected</option>
                                       <option value  = "Featured">Feature</option> 
                                       <option value  = "New Arrival">New Arrival</option> 
                                       <option value  = "Onsale">Onsale</option> 
                                     
                                   
                                      
                                    </select>
                                 </div>   

                                     <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">is Best Selling</label> <br/>
                                    <select className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[300px]">
                                      <option value  = "Nothing Selected">Nothing Selected</option>
                                      <option value  = "yes">Yes</option> 
                                       <option value  = "no">No</option> 
                                   
                                    </select>
                                 </div>  

                                 </div>   

                                 <div className  = "flex mb-[14px]">
                  
                                    <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">is Top Rated</label> <br/>
                                    <select className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[300px]">
                                      <option value  = "Nothing Selected">Nothing Selected</option>
                                      <option value  = "yes">Yes</option> 
                                       <option value  = "no">No</option> 
                                   
                                    </select>
                                   </div>  

                                     <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">is Upsell</label> <br/>
                                    <select className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[300px]">
                                      <option value  = "Nothing Selected">Nothing Selected</option>
                                      <option value  = "yes">Yes</option> 
                                       <option value  = "no">No</option> 
                                   
                                    </select>
                                   </div>  

                                 </div>      

                                <div className  = "flex mb-[14px]">
                  
                                    <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">Actial Price</label> <br/>
                                        <input className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[100%]" placeholder  = "Actual Price"></input>
                               
                                   </div>  

                                    
                                    <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">Sale Price</label> <br/>
                                        <input className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[100%]" placeholder  = "Sale Price"></input>
                               
                                   </div>  
                                    

                                 </div>     

                                     <div className  = "flex mb-[14px]">
                  
                                    <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">Total in Stocks</label> <br/>
                                        <input className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[100%]" placeholder  = "Total in Stocks"></input>
                               
                                   </div>  

                                    
                                    <div className = "px-3 w-[350px]">
                                      <label className  = "text-[15px] font-bold">Order</label> <br/>
                                        <input className  = "p-3 px-5 border border-gray-300 rounded-[10px] w-[100%]" placeholder  = "Order"></input>
                               
                                   </div>  
                                    

                                 </div>     



                        </div>


                        <button className  = "mt-5 px-5 p-3 text-white font-bold rounded-[10px] bg-gradient-to-r from-[#6E55F0] via-[#774DEE] to-[#5769F3]">Add Product </button>





                  </div>

              
        </div>      



    </div>
  )
}
