import React from "react";
import { FaFilter } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

export default function Viewmaterial() {
  let [materials, setmaterial] = useState([]);
  let [selectedrecord, setselectedrecord] = useState([]);
  let [Allchecked, setAllchecked] = useState([]);
  let apiURL = import.meta.env.VITE_APIRASURL;
//   console.log(materials)

     let checkeddata = (e) => {
                  let checkedvalue = e.target.value;
                         if (e.target.checked) {
                         setselectedrecord([...selectedrecord, checkedvalue]);
                    } 
                    else 
                         {
                         let filter = selectedrecord.filter((element) => {
                         return element != checkedvalue;
                         });

                         setselectedrecord(filter);
                    }
                    };

    let checkedAll = (e) => {
    //    setAllchecked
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


      let getmaterials = () => {
    axios.get(`${apiURL}/material/view`)
      .then((res) => res.data)
      .then((finalres) => {
        setmaterial(finalres.materiallist);
      });
  };

              

//   console.log("allchecked", Allchecked);

  useEffect(() => {
    getmaterials();
  }, []);

  return (
    <div>
      <div className="mx-2 mt-4 rounded-[7px] border  border-zinc-300">
        {/*Header  */}
        <div className="border bg-[#F1F5F9] border-zinc-300 p-4  px-3 flex justify-between">
          <div className="text-[26px]  font-medium">View Material</div>

          <div className="flex gap-2">
            <button className="bg-blue-800 p-3 rounded-[7px] text-white">
              <FaFilter />
            </button>

            <button className="bg-[#166534] text-white p-3 px-5 font-bold rounded-[7px]">
              Change Status
            </button>

            <button className="bg-red-800 text-white px-5 p-3 font-bold rounded-[7px]">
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
                      checked   =  {selectedrecord.length == materials.length}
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
                        checked  = {selectedrecord.includes(element._id)}
                      ></input>
                      <label>{element.categoryname}</label>
                    </div>
                  </td>
                  <td className=" py-2 font-medium">{element.order}</td>
                  {/* <td className = " py-2 font-medium">9876543210</td> */}
                  <td className=" py-2 font-medium">
                    <button
                      className={`${element.status == true?   `bg-[#1CB554] ` : `bg-red-600`}  text-white p-4 px-5 rounded-[7px]`}
                    >
                      {element.status  == true? "Active" : "Deactive"}
                    </button>
                  </td>

                  <td className=" py-2">
                    <div className="bg-blue-800 rounded-[50%] w-[40%]  px-3 py-3 text-white flex items-center justify-center">
                      <FaPen />
                    </div>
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
