import React from 'react'

const OrderSummary = ({total ,subtotal , cart , sheppingFee ,setOrderPlace , setOrderSummery ,setCart}) => {

    const handleOrderSummery = ()=>{
        setOrderSummery(false)
        setOrderPlace(true)
        setCart([])
    }

  return (
    <section className='bg-black/90 inset-0 fixed z-40 flex items-center justify-center'>
        <div className='w-[550px] p-8 bg-white rounded-lg'>
            <h1 className='text-zinc-800 text-3xl font-semibold text-center mb-5'>Order Summary </h1>

            <div>
                <div>
                    {
                        cart.map((item)=>(
                            <div key={item.id} className='flex justify-between items-center border-b-1 border-zinc-300 mb-2'>
                                <span className='text-zinc-600'>{item.name} (*{item.quantity})</span>
                                <span className='text-zinc-600'>{item.price * item.quantity}</span>
                             </div>
                        ))
                    }

                    <div className='flex justify-between items-center mt-4'>
                        <span className='text-zinc-600 '>Subtotal</span>
                        <span className='text-zinc-600 '>{subtotal.toFixed(2)}</span>
                    </div>

                    <div className='flex justify-between items-center my-2'>
                        <span className='text-zinc-600 '>Shipping & Hanndling</span>
                        <span className='text-zinc-600 '>{sheppingFee.toFixed(2)}</span>
                    </div>

                    <div className='flex justify-between items-center border-t-1 border-zinc-400 mt-3 '>
                        <span className='text-blue-600 font-semibold '>Order Total</span>
                        <span className='text-blue-600 font-semibold '>{total.toFixed(2)}</span>
                    </div>

                    <div className='flex gap-4 mt-8'>
                        <button className='flex-1 py-2 rounded-lg text-white text-lg bg-zinc-800 active:bg-zinc-500'>Cancel</button>
                        <button className='flex-1 py-2 rounded-lg text-white text-lg bg-auto bg-blue-600 active:bg-blue-800'
                        onClick={handleOrderSummery}
                        >
                            Order Place
                        </button>
                    </div>

                </div>
            </div>

        </div>
    </section>
  )
}

export default OrderSummary
