import React from 'react'
import { useNavigate } from 'react-router'

export default function Login() {

        let navigate = useNavigate()
        let login =(e)=>{
              e.preventDefault()
              navigate('/dashboard')
        }
  return (
    <div>
           <div className  = "bg-[#F9FAFB] flex flex-col gap-[15px] justify-center items-center min-h-screen">

             <div className = "">
                      <img src  = "logo1.svg"/>
                       
             </div>

             <div className  = "w-[38%] text-start p-8 rounded-[14px] bg-[#FFFFFF] shadow-2xl">

                <form  onSubmit = {login} className = "text-start">
                     <h2 className = "text-[25px] font-bold mb-[20px]">Sign in to your account</h2>

                     <div className  = "flex flex-col gap-[10px] mb-[20px]">
                         <p className = "text-[14px] text-black font-medium">Email</p>
                         <div className = "p-3 bg-[#F9FAFB] rounded-[6px] border border-zinc-300">
                               <input className = "w-[90%]" type  = "email" placeholder = "Enter Email"/>
                         </div>
                     </div>

                         <div className  = "flex flex-col gap-[10px]">
                         <p className = "text-[14px] text-black font-medium">password</p>
                         <div className = "p-3 bg-[#F9FAFB] rounded-[6px] border border-zinc-300">
                               <input className = "w-[90%]" type  = "password" placeholder = "Enter Password"/>
                         </div>

                         <button className =  "p-2 bg-[#2563EB] rounded-[6px] text-white font-medium">
                                     Sign In
                         </button>
                     </div>


                </form>

             </div>



              
            

           </div>
    </div>
  )
}
