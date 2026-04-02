import React from "react";
import { FaFilter } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, BrowserRouter , Routes, Route  } from 'react-router';


export default function Viewmaterial() {
  let [materials, setmaterial] = useState([]);
  let [selectedrecord, setselectedrecord] = useState([]);
  let [Allchecked, setAllchecked] = useState([]);
  let apiURL = import.meta.env.VITE_APIRASURL;
  //   console.log(materials)


  // let  {id} = useParams()

  let getmaterials = () => {
    axios
      .get(`${apiURL}/material/view`)
      .then((res) => res.data)
      .then((finalres) => {
        setmaterial(finalres.materiallist);
        console.log(finalres)
      });
  };

  let checkedAll = (e) => {
    if (e.target.checked) {
      setselectedrecord(
        materials.map((element) => {
          return element._id;
        }),
      );
    } else {
      setselectedrecord([]);
    }
  };

  let checkeddata = (e) => {
    let checkedvalue = e.target.value;
    if (e.target.checked) {
      setselectedrecord([...selectedrecord, checkedvalue]);
    } else {
      let filter = selectedrecord.filter((element) => {
        return element != checkedvalue;
      });

      setselectedrecord(filter);
    }
  };

  let stauschanged = () => {
    let obj = {
      data: selectedrecord,
    };

    axios
      .put(`${apiURL}/material/statusupdate`, obj)
      .then((res) => res.data)
      .then((finalres) => {
        //  console.log(finalres)

        if (finalres._status) {
          setselectedrecord([]);
          getmaterials();

          iziToast.success({
            title: "Success",
            message: finalres.message,
            position: "topRight",
          });
        } else {
          iziToast.error({
            title: "error",
            message: finalres.message,
            position: "topRight",
          });
        }
      });
  };

  let deleteMaterial = () => {
        let obj = {
            data  :  selectedrecord
        }
    if (selectedrecord.length >= 1) {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {

           axios.delete(`${apiURL}/material/delete` , obj)
           .then((res)=>res.data)
           .then((finalres)=>{
                if(finalres._status){
                    
                    Swal.fire({
                  title: "Deleted!",
                   text: "Your file has been deleted.",
                   icon: "success",
          });
                 console.log(finalres)     

                }


                else{

                    Swal.fire({
                  title: "Dat not Deleted!",
                   text: "oops ,Your files was not  deleted.",
                   icon: "error",
          });
                   
                }
                  getmaterials();
           })
    
        }
      });
    }

    else{
          toast.warning("data is not selected to perform action")
    }
  };

  useEffect(() => {
    getmaterials();
  }, []);

  return (
    <div>
      <ToastContainer />
      <div className="mx-2 mt-4 rounded-[7px] border  border-zinc-300">
        {/*Header  */}
        <div className="border bg-[#F1F5F9] border-zinc-300 p-4  px-3 flex justify-between">
          <div className="text-[26px]  font-medium">View Material</div>

          <div className="flex gap-2">
            <button className="bg-blue-800 p-3 rounded-[7px] text-white">
              <FaFilter />
            </button>

            <button
              className="bg-[#166534] text-white p-3 px-5 font-bold rounded-[7px]"
              onClick={stauschanged}
            >
              Change Status
            </button>

            <button
              className="bg-red-800 text-white px-5 p-3 font-bold rounded-[7px]"
              onClick={deleteMaterial}
            >
              Delete
            </button>
          </div>
        </div>

        {/* Header */}

        <table className="border border-zinc-300 p-3 px-5 w-[100%]">
          <thead>
            <tr className="my-[15px]">
              <td className="pe-[150px] ps-[10px] py-3 text-start" rowSpan={20}>
                <div className="flex gap-[30px] text-[15px]">
                  <input
                    type="checkbox"
                    onChange={checkedAll}
                    checked={selectedrecord.length == materials.length}
                    className="text-[25px] p-[20px]"
                  ></input>
                  <label className="font-medium ">Name </label>
                </div>
              </td>

              <td className="  py-2 font-medium" rowSpan={1}>
                Order
              </td>
              <td className="  py-2 font-medium" rowSpan={1}>
                STATUS{" "}
              </td>
              <td className="  py-2 font-medium" rowSpan={1}>
                ACTION
              </td>
            </tr>
          </thead>

          <tbody>
            {materials.map((element, index) => {
              return (
                <tr className="my-[15px]">
                  <td className="pe-[150px] ps-[10px] py-3 text-start">
                    <div className="flex gap-[30px]">
                      <input
                        type="checkbox"
                        value={element._id}
                        onChange={checkeddata}
                        checked={selectedrecord.includes(element._id)}
                        // checked = {Allchecked.includes(element.id)}
                      ></input>
                      <label>{element.categoryname}</label>
                    </div>
                  </td>
                  <td className=" py-2 font-medium">{element.order}</td>
                  {/* <td className = " py-2 font-medium">9876543210</td> */}
                  <td className=" py-2 font-medium">
                    <button
                      className={`${element.status == true ? `bg-[#1CB554] ` : `bg-red-600`}  text-white p-4 px-5 rounded-[7px]`}
                    >
                      {element.status == true ? "Active" : "Deactive"}
                    </button>
                  </td>
                  
               
                  <td className = "py-2" >
                       <Link to = {`/Materials/Add/${element._id}`}>
                    <div className="bg-blue-800 rounded-[50%] w-[40%]  px-3 py-3 text-white flex items-center justify-center">
                      <FaPen />
                    </div>
                     </Link>  
                  </td>
               

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
