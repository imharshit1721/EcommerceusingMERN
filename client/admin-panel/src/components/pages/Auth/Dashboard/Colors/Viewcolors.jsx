import React, { useEffect } from 'react'
import { FaFilter } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";




export default function Viewcolors() {

              let apiURL  = import.meta.env.VITE_APIRASURL
              let [data , setdata] = useState([])
              
              let [checkedvalue , setcheckedvalue] = useState([])

                
                 let getcolor = (()=>[
                   axios.get(`${apiURL}/color/view`)
                   .then((res)=>res.data)
                   .then((finalres) =>{
                      // console.log(finalres)
                      setdata(finalres.data)  
                   })
                      
                 ])
                    //  console.log(checkedvalue)
              
                  

                function changestatus(){
                           let obj = {
                            data  :  checkedvalue
                           }

                      axios.put((`${apiURL}/color/changestatus`) , obj)
                      .then((res)=>res.data)
                      .then((finalres)=>{
                           console.log(finalres)

                           if(finalres._status){
                               
                               
                                     getcolor()

                                  iziToast.success({
                                    title: "Success",
                                    message: finalres.message,
                                    position: "topRight",
                                  });
                            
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
                 
                 function checkeddata(e){
                     console.log(e.target.value)
                      let checked = e.target.value

                    if(e.target.checked){
                            setcheckedvalue([...checkedvalue, checked])  
                    }
                    else{
                         let filterdata  = checkedvalue.filter((element)=>element != e.target.value)
                             setcheckedvalue(filterdata)

                    }                        
                 }
                                      

                     function allcheck(e){

                     if(e.target.checked){    

                      setcheckedvalue(data.map((element)=>{
                              
                           return element._id
                       })) 
                     }

                     else{
                          setcheckedvalue([])
                     }
                    }


                      useEffect(() => {
                     
                           getcolor()

                      }, []); 

                  
                  
  return (
    <div>
      
                 <div className =  "mx-2 mt-4 rounded-[7px] border  border-zinc-300">
                                             
                                             {/*Header  */}
                                            <div className  =  "border bg-[#F1F5F9] border-zinc-300 p-4  px-3 flex justify-between"> 
                                                 <div className  =  "text-[26px]  font-medium">

                                                        View Color

                                                 </div>
                            
                                                 <div className  =  "flex gap-2"> 
                                                           
                                                            <button className =  "bg-blue-800 p-3 rounded-[7px] text-white">
                                                                    <FaFilter />
                                                            </button>
                            
                                                            <button 
                                                            className  = "bg-[#166534] text-white p-3 px-5 font-bold rounded-[7px] hover:bg-[#15803d] transition-colors duration-300 cursor-pointer"
                                                             onClick= {changestatus}
                                                            
                                                            >
                                                                       Change Status
                                                            </button>
                            
                                                            <button className  =  "bg-red-800 text-white px-5 p-3 font-bold rounded-[7px] hover:bg-red-700 transition-colors duration-300 cursor-pointer"> 
                                                                         Delete
                                                            </button>
                                                 </div>
                            
                                            </div>
                            
                                            {/* Header */}
                            
                            
                            
                            
                                            <table className  =  "border border-zinc-300 p-3 px-5 w-[100%]" >
                                               <thead>
                                                     <tr className  = "my-[15px]">
                                                      <td className  ="pe-[150px] ps-[10px] py-3 text-start" rowSpan={20}>
                                                        <div className  = "flex gap-[30px] text-[15px]">
                                                        <input type  = "checkbox" 
                                                        onChange = {allcheck}
                                                        checked  = {data.length  == checkedvalue.length}
                                                        className  = "text-[25px] p-[20px]">
                                                      

                                                        </input>
                                                        <label className = "font-medium ">Color Name </label>
                                                        </div> 
                                                      </td>
                            
                                                        <td className="  py-2 font-medium" rowSpan={1}>CODE</td>
                                                        <td className="  py-2 font-medium" rowSpan={1}>ORDER </td> 
                                                        <td className="  py-2 font-medium" rowSpan={1}>STATUS </td> 
                                                        <td className="  py-2 font-medium" rowSpan={1}>ACTION</td>  
                            
                                                     </tr>
                            
                                               </thead>
                            
                            
                                               <tbody>
                                                      
                                                      {  

                                                      data.map((element , index)=>{
                                                       
                                                        return(
                                                     
                                                      <tr  key={index}  className   = "my-[15px]">
                                                           <td className  = "pe-[150px] ps-[10px] py-3 text-start">
                            
                                                            <div className = "flex gap-[30px]">
                                                               <input

                                                               onChange = {checkeddata}
                                                               value    = {element._id}
                                                               type     = "checkbox"
                                                               checked  = {checkedvalue.includes(element._id)}
                                                              /> 
                                                               <p>{element.colorName}</p>
                            
                                                            </div>
                            
                                                           </td>
                                                           <td className  = " py-2 font-medium">{element.colorcode}</td>
                                                           <td className = " py-2 font-medium">{element.order}</td>
                                                           <td className = " py-2 font-medium">
                                                                 
                                                                  <button className   = {`${element.status ?  'bg-[#1CB554]' : 'bg-red-600' }  text-white p-4 px-5 rounded-[7px]` }>
                                                                              {element.status ? "Active" :  "Deactive"}
                                                                  </button>                                
                                                           </td>
                            
                                                           <td className  =  " py-2">
                                                              
                                                                <div className  = "bg-blue-800 rounded-[50%] w-[40%]  px-3 py-3 text-white flex items-center justify-center">
                                                                       <FaPen />
                                                                </div>
                            
                                                           </td>
                                                      </tr>
                                                      )
                                                      })} 
                                                
                            
                            
                            
                                                       
                                                        
                            
                                               </tbody>
                            
                                            </table>
                            
                                         </div>
                        

           

    </div>
  )
}
