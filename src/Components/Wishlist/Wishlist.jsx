import React from "react";
import sweater from "../../assets/sweater.png";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import product from "../Proructs/Product";

const Wishlist = ({ activePanel, handleClose, wishlist }) => {
  return (
    <div
      className={`flex justify-between flex-col gap-3 bg-zinc-200 border-l border-0 pt-8 pb-2 w-[400px] fixed top-0 right-0 bottom-0 left-auto transition-transform duration-300
    z-40 transform ${
      activePanel === "wishlist" ? "translate-x-0" : "translate-x-full"
    }`}
    >
      {/* heading  */}
      <div className="text-center">
        <h1 className="text-zinc-800 text-2xl font-bold">Your Wishlist</h1>
      </div>
      {/* cart items  */}

      <div className="flex-1">
        {wishlist.map((product) => {
          return (
            <div className="bg-white px-8 py-1 border-y-1 border-zinc-300 flex items-center justify-between gap-3">
              {/* image  */}
              <div className=" w-20 h-20">
                <img
                  src={product.Image}
                  alt=""
                  className=" w-full h-full object-contain"
                />
              </div>

              {/* details  */}
              <div className="flex-1 flex flex-col gap-2">
                <div className="flex justify-between">
                  <h1 className="text-zinc-800 font-semibold text-lg">
                    {product.name}
                  </h1>
                  <button className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white mr-[29px]">
                    <FaTrash />
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <div className="mb-3">
                    {product.onSali && (
                      <span className="text-zinc-500 font-semibold text-lg line-through mr-8">
                        ${product.oldPrice}
                      </span>
                    )}
                    <span className="text-red-500 font-semibold text-lg">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <button className="px-5 py-1.5 rounded-full bg-blue-500 text-white">
                    Add to cart{" "}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* buttons  */}
      <div className="flex gap-4">
        <button
          className="bg-blue-500 text-white text-lg py-2 w-full active:bg-blue-700"
          onClick={handleClose}
        >
          close
        </button>
        <button className="bg-blue-500 text-white text-lg py-2 w-full active:bg-blue-700">
          Clear all
        </button>
      </div>
    </div>
  );
};

export default Wishlist;
