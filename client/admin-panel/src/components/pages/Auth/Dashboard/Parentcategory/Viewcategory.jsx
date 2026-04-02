import React from "react";
import { FaFilter } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
export default function Viewcategory() {
  let apiURL = import.meta.env.VITE_APIRASURL;
  let [category, setcategory] = useState([]);
  let [Imgstaticpath, setImgstaticpath] = useState();

  let getCategory = () => {
    axios
      .get(`${apiURL}/category/view`)
      .then((res) => res.data)
      .then((finalres) => {
        if (finalres._status) {
          setcategory(finalres.data);
          setImgstaticpath(finalres.path);
        }
      });
  };

  console.log("category data this is ", category);

  useEffect(() => {
    getCategory();
  }, []);

  return (
    <div>
      <div className="mx-2 mt-4 rounded-[7px] border  border-zinc-300">
        {/*Header  */}
        <div className="border bg-[#F1F5F9] border-zinc-300 p-4  px-3 flex justify-between">
          <div className="text-[26px]  font-medium">Newsletter Management</div>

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
                    className="text-[25px] p-[20px]"
                  ></input>
                  <label className="font-medium ">Name </label>
                </div>
              </td>

              <td className="  py-2 font-medium" rowSpan={1}>
                Image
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
            {category.map((element, index) => {
              return (
                <tr className="my-[15px]">
                  <td className="pe-[150px] ps-[10px] py-3 text-start">
                    <div className="flex gap-[30px]">
                      <input type="checkbox"></input>
                      <label>{element.categoryName}</label>
                    </div>
                  </td>
                  <td className=" py-2 font-medium">
                    <img
                      src={Imgstaticpath + element.image}
                      width="50"
                      height="50"
                    ></img>
                  </td>
                  <td className=" py-2 font-medium">{element.order}</td>
                  <td className=" py-2 font-medium">
                    <button className="bg-[#1CB554] text-white p-4 px-5 rounded-[7px]">
                      {element.status ? "Active" : "Deactive"}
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
