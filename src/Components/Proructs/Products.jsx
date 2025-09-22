import React, { useState } from 'react'
import productList from "./Product.js"
import { GoHeartFill } from 'react-icons/go'
const Products = ({search , addToCart, addToWishlist}) => {

    const categories = ["All" , "Mens" , "Womens" , "Kids" , "New Arrivals" , "On Sale"]

    const [activeTab , setIctiveTab] = useState("All")

    const filteredProduct = productList.filter((item)=>{
      const matchByCatetory = 
      (activeTab === "All") ||
      (activeTab === "On Sale" && item.onSali)||
      (activeTab === "New Arrivals" && item.newArrival)|| 
      (activeTab === item.catagory)
      const matchSearch = item.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
      return matchByCatetory && matchSearch;
    })

    const renderProducts = filteredProduct.map((product , index)=>{
      return (
        <div key={index} className='bg-zinc-200 p-4 rounded-lg'>
          <div className='flex justify-between items-center'>
            <button className='text-3xl text-zinc-300' onClick={()=>addToWishlist(product)}>
              <GoHeartFill />
            </button>
            <div>
              {

                (product.onSali || product.newArrival) &&
                (
                  <span className={`py-1 px-3 text-white ${product.onSali ? "bg-red-500" : "bg-green-500"}`}>
                    {product.onSali ? "Sale" : "New"}
                    {/* {console.log(product.onSali)} */}
                  </span>
                )
              }
            </div>
          </div>
          {/* image  */}
          <div className=' h-[30vh]'>
            <img src={product.Image} alt="" />
          </div>
          {/* product details  */}
          <div className='text-center mt-10'>
              <h3 className='text-[1.2rem] font-semibold'>{product.name}</h3>
              <div className='mb-3'>
                {
                  product.onSali &&
                  <span className='text-zinc-500 font-semibold text-lg line-through mr-8'>${product.oldPrice}</span>
                }
                <span className='text-red-500 font-semibold text-lg'>${product.price.toFixed(2)}</span>
              </div>
              <button className='bg-blue-500 py-2 w-full rounded-lg active:bg-blue-700 text-white cursor-pointer'
                onClick={()=> addToCart(product)}
              >
                Add to cart
              </button>
            </div>
        </div>
      )
    })

  return (
    <section id='product-section' className='max-w-[1200px] px-10 mx-auto py-10'>
        {/* TABS  */}
       <div className='flex gap-3 items-center justify-center mt-8'>
         {
            categories.map((category)=>{
                return (
                    <button key={category}
                     className={`py-2 px-6  rounded-full text-lg  text-zinc-800 ${activeTab === category ? "bg-blue-500" : "bg-zinc-100"}`}
                     onClick={()=> setIctiveTab(category)}
                    >
                        {category}
                    </button>
                )
            })
         }
       </div>
       {/* Product listing  */}
       <div className='grid grid-cols-4 gap-8 mt-12'>
         {
          filteredProduct.length === 0 ?
          <p className='text-zinc-800 text-lg text-center col-span-4'>No product found</p> :
          renderProducts
         }
       </div>
    </section>
  )
}

export default Products
