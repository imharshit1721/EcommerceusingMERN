import React from "react";
import { useState } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import axios from "axios";
import { useEffect } from "react";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import { useNavigate } from "react-router";

export default function Addsubcategory() {
  const navigate = useNavigate();
  let apiURL = import.meta.env.VITE_APIRASURL;
  let imgDef = "/noimgpreview.jpg";
  let [imagepreview, setimgpreview] = useState(imgDef);
  // let [categoryerr, setcaterr] = useState(true);
  // let [ordererr, setordererr] = useState(true);
  // let [catimgerr, setcatimgerr] = useState(true);
  let [categoryval, setcatval] = useState("");
  let [orderval, setorderval] = useState("");
  let [catimgval, setcatimgval] = useState("");
  let [parentdata ,  setparentdata] = useState([])
  // let [subcategorydata  , letsubcategorydata] = useState([])
  // let [path   , setpath] = useState()

  
  let getparent = (()=>{
       
        axios.get(`${apiURL}/subcategory/parent`)
        .then((res)=>res.data)
        .then((finalres)=>{
                 setparentdata(finalres.parentdata)
                 
        })
  }) 

  let Handlesubmit = (e) => {
      e.preventDefault();

    let formData = new FormData(e.target);

    axios.post(`${apiURL}/subcategory/add`, formData)
      .then((res) => res.data)
      .then((finalres) => {
        if (finalres._status) {
          iziToast.success({
            title: "Success",
            message: finalres.message,
            position: "topRight",
          });
          e.target.reset();
          setTimeout(() => {
            navigate("/Subcategory/View");
          }, 2000);
        } else {
          if (finalres.errormessage) {
            for (let a of finalres.errormessage) {
              for (let x in a) {
                // console.log(key ,value)
                iziToast.error({
                  title: "error",
                  message: a[x],
                  position: "topRight",
                });
              }
            }
          }
          else{
               iziToast.error({
                  title: "error",
                  message: finalres.message,
                  position: "topRight",
                });

                    
          }

          console.log(finalres)
        }
      });
  };
      


  useEffect(()=>{
       getparent()    
      
      

  } , [])

  //  console.log("parent dtata" , parentdata)
  



  // let  Handlesubmit = (e) => {
  //   e.preventDefault();

  //   // if (categoryval == "") {
  //   //   setcaterr(false);
  //   // }

  //   // if (orderval == "") {
  //   //   setordererr(false);
  //   // }

  //   // if (imagepreview == imgDef) {
  //   //   setcatimgerr(false);
  //   // }
  // };

  return (
    <div>
      <div>
        <form
          className="w-[96%]  mx-5 mt-5 border border-zinc-400 rounded-[10px] pb-[30px]"
          onSubmit={Handlesubmit}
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
              <label className="font-bold text-[20px]">Category image</label>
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
                  Category image is required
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
                    //  name  =  "categoryName"
                    name = "parentcategory"
                  >
                    <option value="Select category">Select Category </option>
                    {/* <option value  = "women">women</option>
                     <option value="men">men </option>
                      <option value="kids">kids</option>
                      <option value="Sports">Sports </option>  */}
                    {
                      parentdata.map((element , index)=>{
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
                  </label>
                </div>

                <input
                  type="input"
                  placeholder="Sub Category Name"
                  name="subCategoryName"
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
