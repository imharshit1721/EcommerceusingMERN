import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Mainlayout from './components/common/Mainlayout.jsx'
import { BrowserRouter , Routes, Route } from 'react-router'
import Dashboard from './components/pages/Auth/Dashboard/Dashboard.jsx'
import Login from './components/pages/Auth/Login.jsx'
import Two from './components/pages/Auth/Dashboard/Two.jsx'
import Viewuser from './components/pages/Auth/Dashboard/User/Viewuser.jsx'
import Contactenquirys from './components/pages/Auth/Dashboard/Enquirys/Contactenquirys.jsx'
import Newsletter from './components/pages/Auth/Dashboard/Enquirys/Newsletter.jsx'
import Viewcolors from './components/pages/Auth/Dashboard/Colors/Viewcolors.jsx'
import Addcolor from './components/pages/Auth/Dashboard/Colors/Addcolor.jsx'
import Addmaterials from './components/pages/Auth/Dashboard/Materials/Addmaterials.jsx'
import Viewmaterial from './components/pages/Auth/Dashboard/Materials/Viewmaterial.jsx'
import Addcategory from './components/pages/Auth/Dashboard/Parentcategory/Addcategory.jsx'
import Viewcategory from './components/pages/Auth/Dashboard/Parentcategory/Viewcategory.jsx'
import Addsubcategory from './components/pages/Auth/Dashboard/Subcategory/Addsubcategory.jsx'
import Viewsubcategory from './components/pages/Auth/Dashboard/Subcategory/Viewsubcategory.jsx'
import Addsubsubcategory from './components/pages/Auth/Dashboard/SubSubcategory/Addsubsubcategory.jsx'
import Viewsubsubcategory from './components/pages/Auth/Dashboard/SubSubcategory/Viewsubsubcategory.jsx'
import Addproduct from './components/pages/Auth/Dashboard/Product/Addproduct.jsx'
import Viewproduct from './components/pages/Auth/Dashboard/Product/Viewproduct.jsx'
import Addwhychooseus from './components/pages/Auth/Dashboard/Whychooseus/Addwhychooseus.jsx'
import Viewwhychooseus from './components/pages/Auth/Dashboard/Whychooseus/Viewwhychooseus.jsx'
import Orders from './components/pages/Auth/Dashboard/Order/Orders.jsx'
import Addsliders from './components/pages/Auth/Dashboard/Sliders/Addsliders.jsx'
import Viewsliders from './components/pages/Auth/Dashboard/Sliders/Viewsliders.jsx'
import Addcountry from './components/pages/Auth/Dashboard/Country/Addcountry.jsx'
import Viewcountry from './components/pages/Auth/Dashboard/Country/Viewcountry.jsx'
import Addtestimonial from './components/pages/Auth/Dashboard/Testimonial/Addtestimonial.jsx'
import Viewtestimonial from './components/pages/Auth/Dashboard/Testimonial/Viewtestimonial.jsx'
import Addfaqs from './components/pages/Auth/Dashboard/Faqs/Addfaqs.jsx'
import Viewfaqs from './components/pages/Auth/Dashboard/Faqs/Viewfaqs.jsx'
import ViewColor from './components/pages/Auth/Dashboard/Colors/View.jsx'


createRoot(document.getElementById('root')).render(
  
    <BrowserRouter>

    <Routes>
      <Route element  = {<Mainlayout/>}>

            <Route path  = "/dashboard" element  = {<Dashboard/>}></Route>
            <Route path = "/viewuser"   element  = {<Viewuser/>}></Route>
            <Route path  = "/contactenquiry" element = {<Contactenquirys/>}></Route>
            <Route path = "/newsletter" element  = {<Newsletter/>}></Route>
            <Route path = "color">
              
              <Route path  = "View" element  = {<Viewcolors/>}></Route>
              <Route path = "Add" element = {<Addcolor/>}></Route>
              <Route path = "Viewgit" element  = {<ViewColor/>}></Route>

            </Route> 
                    {/* <Route path  = "/Viewcolor" element  = {<Viewcolors/>}></Route> */}

            <Route path  = "Materials"> 
               <Route path  = "Add"  element = {<Addmaterials/>}></Route>
                 <Route path  = "Add/:id" element = {<Addmaterials/>}></Route>
               <Route path  = "View" element = {<Viewmaterial/>}></Route>

            </Route>     


            <Route path = "Parentcategory">
                 <Route path  = "Add" element  = {<Addcategory/>}></Route>
                 <Route path =  "View" element = {<Viewcategory/>}></Route>

            </Route>   

            <Route path   = "Subcategory">
                <Route path  = "Add" element = {<Addsubcategory/>}></Route>
                 <Route path  = "View" element = {<Viewsubcategory/>}></Route> 
            </Route>

           <Route path  = "SubSubcategory">
               <Route path  =  "Add" element = {<Addsubsubcategory/>}></Route>
               <Route path  = "View" element = {<Viewsubsubcategory/>}></Route>
           </Route> 

           <Route path = "Product">
               <Route path  = "Add" element = {<Addproduct/>}></Route>
               <Route path  = "View" element = {<Viewproduct/>}></Route>
           </Route>

           <Route path  = "Whychooseus">

               <Route path  = "Add" element = {<Addwhychooseus/>}></Route>
               <Route path  = "View" element = {<Viewwhychooseus/>}></Route>
            
           </Route>

           <Route path = "Orders" >
                 <Route path  = "Orders" element  = {<Orders/>}></Route>
           </Route>

           <Route path  = "Sliders">
                <Route path = "Add" element  = {<Addsliders/>}></Route>
                  <Route path = "View" element  = {<Viewsliders/>}></Route> 

           </Route>

          <Route path  = "Country">
               <Route path  = "Add"  element = {<Addcountry/>}></Route>
               <Route path  = "View" element = {<Viewcountry/>}></Route>
            </Route> 

           <Route path   ="Testimonial">

              <Route path = "Add" element = {<Addtestimonial/>}></Route>
              <Route path  = "View" element  = {<Viewtestimonial/>}></Route>
            </Route> 

           <Route path = "Faqs">

             <Route path   ="Add" element  = {<Addfaqs/>}></Route>
             <Route path   ="View" element  = {<Viewfaqs/>}></Route>
           </Route> 

            <Route path = "/two"  element = {<Two/>}></Route>

          
      </Route>


      <Route path  = "/"  element = {<Login/>}></Route>



    </Routes>
    
    </BrowserRouter>,
)
