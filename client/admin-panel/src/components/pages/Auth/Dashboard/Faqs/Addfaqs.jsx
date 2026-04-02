import React from 'react'

export default function Addfaqs() {
  return (
    <div>
        
        
          <div className =  "mt-[20px] border border-gray-300 rounded-[20px]  mb-[100px]">  

           <form> 

         
            <div className =  "py-5 px-3 bg-[#F1F5F9]  border border-gray-300 flex justify-between rounded-[10px]">
                 <p className = "font-medium text-[25px] ">Add Faqs</p>
                 
            </div>
              

              <div className  =  "m-4 ">

                 <label className  = "font-bold text-[20px] pb-[10px]">Question</label> 
           
                 <input type  = "text" name  = "Question" placeholder = "Question" className  =  "p-3 mt-[10px] border border-gray-300 rounded-[13px]  w-[100%]" /> 
               

              </div>


                  <div className  =  "m-4 ">

                   
                 <label className  = "font-bold text-[20px] pb-[10px]">Answer</label> 
                  <textarea  name  = "Answer" placeholder = "Answer" className  =  "p-3 mt-[10px] border border-gray-300 rounded-[13px]  w-[100%]" />  

                  </div>


               


              <div className  = "m-4">


                <label className  = "font-bold text-[20px] pb-[10px]">Order</label> 
           
                 <input type  = "text" placeholder = "Order" className  =  "p-3 mt-[10px] border border-gray-300 rounded-[13px] w-[100%]" /> 
               
              </div>



                  <button className  = "px-5 py-3 bg-[#6B21A8] text-white m-5 font-bold rounded-[14px]">Add Faq</button>
            </form>
                



           </div>  


    </div>
  )
}
