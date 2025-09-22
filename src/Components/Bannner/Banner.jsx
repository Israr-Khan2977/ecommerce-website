import React from 'react'
import BannerImage from "../../assets/banner.jpg"
const Banner = () => {
  return (
    <section className='h-[60vh] bg-red-300  mt-[14vh] bg-cover bg-top' style={{backgroundImage:`url(${BannerImage})`}}>
      <div className='flex flex-col gap-3 max-w-[1200px] px-10 mx-auto h-full justify-center'>
        <h1 className='text-8xl text-red-500 font-bold uppercase tracking-tight'>Big Sale!</h1>
        <h2 className='text-3xl text-zinc-800'>Up to 50% Up - Limited Time Only</h2>
        <div className='text-6xl flex gap-3 '>
            <span className='bg-zinc-800 text-white p-2' >00</span>:
            <span className='bg-zinc-800 text-white p-2' >00</span>:
            <span className='bg-zinc-800 text-white p-2' >00</span>
        </div>
      </div>
    </section>
  )
}

export default Banner
