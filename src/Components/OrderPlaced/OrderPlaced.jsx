import React from 'react'

const OrderPlaced = ({setOrderPlace}) => {
  return (
    <section className='bg-black/90 inset-0 fixed z-40 flex items-center justify-center'>
        <div className='w-[400px] text-center p-8 bg-white rounded-lg'>
            <h2 className='text-3xl text-green-500 font-bold'> Order Placed!</h2>
            <p className='text-zinc-800 my-4'>Thanks for your purchase!</p>
            <button className='py-3 px-6 text-white bg-blue-500 active:bg-blue-700 rounded-lg'
            onClick={()=>setOrderPlace(false)}
            >
                Close
            </button>
        </div>
    </section>
  )
}

export default OrderPlaced
