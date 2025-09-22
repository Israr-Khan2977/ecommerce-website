import React from 'react'
import logo from "../../assets/logo.png"
import { FaHeart, FaSearch } from 'react-icons/fa'
import { MdShoppingBag } from 'react-icons/md'
const Navbar = ({handleScroll , setSearch , isScroll , handlePanel , totalItem}) => {
  return (
    <header className={`bg-white fixed top-0 left-0 right-0 z-30 ${isScroll ? "shadow-lg" : " "}`}>
        <nav className={` max-w-[1200px] px-10 mx-auto h-[14vh] flex items-center justify-between`}>
            {/* logo */}
            <a href="" className='w-15 h-15 p-2 bg-zinc-200 rounded-full flex'>
                <img src={logo} alt="" className='w-full h-full object-contain' />
            </a>
            {/* nav action  */}
            <div className='flex gap-4'>
                {/* search bar  */}
                <div className='flex items-center bg-white rounded-full p-1 border-2 border-blue-600'>
                    <input type="text" name='search' id='search' placeholder='Search..'
                    className='h-10 border-none outline-none flex-1 pl-4'
                    onFocus={handleScroll}
                    onChange={(e)=> setSearch(e.target.value)}
                    />
                    <button className='w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white'>
                        <FaSearch />
                    </button>
                </div>
                {/* buttons  */}
                <button className='text-[1.7rem] text-zinc-800 relative'
                    onClick={()=>handlePanel("wishlist")}
                >
                    <FaHeart />
                    <span className='flex items-center justify-center bg-red-500 rounded-full w-4 h-4 text-[14px] text-white absolute top-6 right-3'>
                        1
                    </span>
                </button>
                <button className='text-[1.7rem] text-zinc-800 relative'
                    onClick={()=>handlePanel("cart")}
                >
                    <MdShoppingBag />
                    {
                        totalItem > 0 &&
                        <span className='flex items-center justify-center bg-red-500 rounded-full w-4 h-4 text-[14px] text-white absolute top-6 right-3'>
                        {totalItem}
                        </span>
                    }
                </button>

            </div>
        </nav>
    </header>
  )
}

export default Navbar
