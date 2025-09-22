import React from "react";
import sweater from "../../assets/sweater.png";
import {
  FaFlushed,
  FaFolderPlus,
  FaMinus,
  FaPlus,
  FaTrash,
} from "react-icons/fa";

const Cart = ({ activePanel, handleClose, cart , deleteItem , increamentQuantity , deacreamentQuantity , subtotal , total , sheppingFee , setOrderSummery}) => {
  return (
    <div
      className={`not-odd:flex justify-between flex-col gap-3 bg-zinc-200 border-l border-0 pt-8 pb-2 w-[400px] fixed top-0 right-0 bottom-0 left-auto transition-transform duration-300
    z-40 transform ${
      activePanel === "cart" ? "translate-x-0" : "translate-x-full"
    }`}
    >
      {/* heading  */}
      <div className="text-center">
        <h1 className="text-zinc-800 text-2xl font-bold">Your Cart</h1>
      </div>
      {/* cart items  */}

      <div className="flex-1 flex flex-col gap-2 overflow-y-auto scroll">
        {
          cart.length === 0 ?
          (
            <p className="text-center text-zinc-800">Your cart is empty</p>
          ):
          cart.map((product, index) => (
          <div
            key={index}
            className={`px-8 py-1 border-y-1 border-zinc-300 flex items-center justify-between gap-3 ${
              index % 2 === 0 ? "bg-blue-300" : "bg-white"
            }`}
          >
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
                <button className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white mr-[29px]"
                  onClick={()=> deleteItem(product)}
                >
                  <FaTrash />
                </button>
              </div>
              <div className="flex justify-between items-center">
                <div >
                  {product.onSali && (
                    <span className="text-zinc-500 font-semibold text-lg line-through mr-5">
                      ${product.oldPrice}
                    </span>
                  )}
                  <span className="text-red-500 font-semibold text-lg">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-7 h-7 bg-blue-500 flex items-center justify-center rounded-full text-white text-[14px]"
                  onClick={()=>deacreamentQuantity(product)}
                  >
                    <FaMinus />
                  </button>
                  <span>{product.quantity}</span>
                  <button className="w-7 h-7 bg-blue-500 flex items-center justify-center rounded-full text-white text-[14px]"
                  onClick={()=>increamentQuantity(product)}
                  >
                    <FaPlus />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
        }
      </div>
      <div className="flex flex-col gap-2 px-8 border-y border-zinc-300">
        <div className="flex justify-between">
          <span className="text-zinc-800">Subtotal</span>
          <span className="text-zinc-800">${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-zinc-800">Sheping & Handlings</span>
          <span className="text-zinc-800">${sheppingFee}</span>
        </div>
        <div className="flex justify-between border-t border-zinc-700">
          <span className="text-lg text-blue-500 font-bold">Order Total</span>
          <span className="text-lg text-blue-500 font-bold">${total.toFixed(2)}</span>
        </div>
      </div>

      {/* buttons  */}
      <div className="flex gap-4">
        <button
          className="bg-blue-500 text-white text-lg py-2 w-full active:bg-blue-700"
          onClick={handleClose}
        >
          close
        </button>
        <button className={` text-white text-lg py-2 w-full active:bg-blue-700 ${cart.length === 0 ? "bg-gray-400 cursor-not-allowed " : " bg-blue-500"}`}
        disabled = {cart.length === 0}
        onClick={()=>setOrderSummery(true)}
        >
          checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
