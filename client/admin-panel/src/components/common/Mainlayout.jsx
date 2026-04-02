import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router'
import Sidebar from './sidebar'

export default function Mainlayout() {
  return (
    <div className = 'grid grid-cols-[20%_80%]'>
            <Sidebar/>
           <div className='h-[100vh] relative'>
                <Header/>
                <Outlet/>
                <Footer/>

           </div>
         
    </div>
  )
}
