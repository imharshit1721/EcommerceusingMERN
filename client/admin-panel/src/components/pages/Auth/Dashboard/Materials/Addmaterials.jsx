import React, { useState } from 'react'
import axios from 'axios' 
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router";
import { useEffect } from 'react';


export default function Addmaterials() {
     const navigate = useNavigate();
      
     let [singleData , setsingleData] = useState()
     let apiURL  = import.meta.env.VITE_APIRASURL
     let {id} = useParams()
   
       
     
     let method = id  ?  "put" : "post"
     let Url =  id  ?  `/material/update/${id}` :  "/material/Add" 
    

     let handleSubmit = ((e)=>{
      
        e.preventDefault()
          
       
        let materialname  = e.target.name.value
        let materialorder = e.target.order.value


        let obj  = {
             
             categoryname :  materialname,
              order :  materialorder

            }
           
            
            axios[method](`${apiURL}${Url}` , obj)
           .then((res)=> res.data)
           .then((finalres)=>{
                // console.log(finalres)
                if(finalres._status){

                    iziToast.success({
                    title: "Success",
                    message: finalres.message,
                    position: "topRight",
                });
                     e.target.reset()
                    setTimeout(()=>{
                         navigate('/Materials/View')
                    } , 2000)
                  
                }

                else{
                    iziToast.error({
                    title: "error",
                    message: finalres.message,
                    position: "topRight",
                });


                    
                }
            })



       
      

        
    
  
       })

        


       useEffect(()=>{

            axios.get(`${apiURL}/Material/singledata/${id}`)
            .then((res)=>res.data)
            .then((finalres)=>{
                console.log(finalres)
                setsingleData(finalres.data)
                    
            })

       }, [id])


    //    console.log("singleData" ,singleData)


       
         
         
   

    

  return (
    <div>


          <div className =  "mt-[20px] border border-gray-300 rounded-[20px]  mb-[100px]">  

           <form  onSubmit  = {handleSubmit}> 

         
            <div className =  "py-5 px-3 bg-[#F1F5F9]  border border-gray-300 flex justify-between rounded-[10px]">
                 <p className = "font-medium text-[25px] ">
                 { singleData ? "update Materials" : "Add Materials"}
                 </p>
                 
            </div>
              

              <div className  =  "m-4 ">

                 <label className  = "font-bold text-[20px] pb-[10px]">Category Name</label> 
           
                 <input type  = "text"
                  placeholder = "Material Name" 
                  name  =  "name"
                  defaultValue = {singleData ? singleData.categoryname : ""}
                //    defaultValue = {id ? singleData.categoryname : ""} 
                 className  =  "p-3 mt-[10px] border border-gray-300 rounded-[13px] w-[100%]" /> 
               

              </div>


              <div className  = "m-4">


                <label className  = "font-bold text-[20px] pb-[10px]">Order</label> 
           
                 <input type  = "text"
                  placeholder = "Order" 
                  name  = "order"
                  defaultValue={singleData  ? singleData.order : ""}
                //    defaultValue={id  ? singleData.order : ""} 
                  className  =  "p-3 mt-[10px] border border-gray-300 rounded-[13px] w-[100%]" /> 
               
              </div>



                  <button className  = "px-5 py-3 bg-[#6B21A8] text-white m-5 font-bold rounded-[14px]">
                 {   singleData ?  "update" : "Add Color"  }
                  </button>
            </form>
                



           </div>  

 
    </div>
  )
}
