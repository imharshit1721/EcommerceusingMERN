import React from "react";
import { useState } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import axios from "axios";
import { useEffect } from "react";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import { useNavigate } from "react-router";

export default function Addsubsubcategory() {
   const navigate = useNavigate();
    let apiURL = import.meta.env.VITE_APIRASURL;
  let imgDef = "/noimgpreview.jpg";
  let [imagepreview, setimgpreview] = useState(imgDef);
  // let [categoryerr, setcaterr] = useState(true);
  // let [ordererr, setordererr] = useState(true);
  let [catimgerr, setcatimgerr] = useState(true);
  let [categoryval, setcatval] = useState("");
  let [orderval, setorderval] = useState("");
  let [catimgval, setcatimgval] = useState("");
  let [parentdata  , setparentdata] = useState([]);
  let [subcategorydata , setsubcategorydata] = useState([]);


   let getparent = (()=>{
         
          axios.get(`${apiURL}/subsubcategory/parent`)
          .then((res)=>res.data)
          .then((finalres)=>{
                setparentdata(finalres.getparentcategory)       
          })
    }) 

  let getsubcategory = ((e)=>{
           
          let id  = e.target.value
          console.log("id" ,  id)
             
          axios.get(`${apiURL}/subsubcategory/parent/${id}`)
          .then((res)=>res.data)
          .then((finalres)=>{
                setsubcategorydata(finalres.subcategorydata) 
                console.log(finalres.data)      
          })
    })

 


     


  let Handlesubmit = (e) => {

    e.preventDefault();
     
      axios.post(`${apiURL}/subsubcategory/add`)
      .then((res)=>res.data)
      .then((finalres)=>{
           
      })

   };

   useEffect(()=>{
          getparent()
   }, [])
     
   


  return (
    <div>
      <div>
        <form
          className="w-[96%]  mx-5 mt-5 border border-zinc-400 rounded-[10px] pb-[30px]"
          onSubmit={(e) => Handlesubmit()}
        >
          <div className="py-5 px-3 bg-[#F1F5F9] flex justify-between rounded-[10px]">
            <p className="font-medium text-[20px] ">Add Sub Category</p>
          </div>

          <div className="flex  flex-wrap">
            <div className="basis-[28%] p-4">
              <input
                className="mb-[20px]"
                type="file"
                name="image"
                onChange={(e) =>
                  setimgpreview(URL.createObjectURL(e.target.files[0]))
                }
              />
              <label className="font-bold text-[20px]">
                Sub Category image
              </label>
              <div className="relative">
                <img
                  src={imagepreview}
                  className="w-[300px] h-[250px] mt-[10px]"
                />
                <IoIosCloseCircleOutline
                  className={`absolute top-[-8px] right-[-6px] ${imagepreview == imgDef ? "hidden" : ""}`}
                  onClick={() => {
                    setimgpreview(imgDef);
                  }}
                />
                {/* <p className={`text-red-500 ${catimgerr ? "hidden" : ""}`}>
                  Sub Category image is required
                </p> */}
              </div>
              <button className="px-5 py-3 bg-[#6B21A8] text-white m-5 font-bold rounded-[14px]">
                Add Sub Category
              </button>
            </div>

            <div className="basis-[65%] mt-[20px]">
              <div className="mb-[15px]">
                <div className="mb-[10px]">
                  <label className="font-bold text-[18px]">
                    Parent Category Name
                  </label>{" "}
                  <br />
                  <select className="w-full p-2 border border-gray-300 rounded-[10px]" 
                    name   = "parentcategory"
                    onChange = {getsubcategory}
                  >
                    <option value="Select category">Select Category </option>

                    {
                          parentdata.map((element ,  index)=>{
                            return(
                              <option value  = {element._id}> {element.categoryName} </option> 
                            )
                          })

                    }
                   
                  </select>
                </div>
              </div>

              <div className="mb-[15px]">
                <div className="mb-[10px]">
                  <label className="font-bold text-[18px]">
                    Sub Category Name
                  </label>{" "}
                  <br />
                  <select className="w-full p-2 border border-gray-300 rounded-[10px]" 
                   name = "subcategory"
                  >
                    <option value="Select category">Select sub Category </option>

                    {
                      subcategorydata.map((element , index)=>{
                           return(
                                  <option value  = {element._id}> {element.subCategoryName} </option> 

                           )  

                      })
                    }

                 
                  </select>
                </div>
              </div>

              <div className="mb-[15px]">
                <div className="mb-[10px]">
                  <label className="font-bold text-[18px]">
                    {" "}
                    Sub Sub Category Name
                  </label>
                </div>

                <input
                  type="input"
                  placeholder="Category Name"
                  name ="subsubcategoryName"
                  value={categoryval}
                  onChange={(e) => {
                    setcatval(e.target.value);
                  }}
                  className="w-full p-2 border border-gray-300 rounded-[10px]"
                />
                {/* <p className={`text-red-500 ${categoryerr ? "hidden" : ""}`}>
                  Category name is required
                </p> */}
              </div>

              <div>
                <div className="mb-[10px]">
                  <label className="font-bold text-[18px]">Order</label>
                </div>

                <input
                  type="input"
                  placeholder="Order"
                  name="order"
                  value={orderval}
                  onChange={(e) => {
                    setorderval(e.target.value);
                  }}
                  className="w-full p-2 border border-gray-300 rounded-[10px]"
                />
                {/* <p className={`text-red-500 ${ordererr ? "hidden" : "false"}`}>
                  Category name is required
                </p> */}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
