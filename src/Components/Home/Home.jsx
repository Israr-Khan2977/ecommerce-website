import React, { act, useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import Banner from '../Bannner/Banner'
import Products from '../Proructs/Products'
import Cart from '../Cart/Cart'
import Wishlist from '../Wishlist/Wishlist'
import OrderSummary from '../OrderSummary/OrderSummary'
import OrderPlaced from '../OrderPlaced/OrderPlaced'
import product from '../Proructs/Product'

const Home = () => {

  const [activePanel , setActivePanel] = useState(null)

  const [search , setSearch] = useState("")

  const [isScroll , SetIsScroll] = useState(false)
  const [cart , setCart] = useState([])
  const [wishlist , setWishlist] = useState([])
  const [orderSummery , setOrderSummery] = useState(false)
  const [orderPlace , setOrderPlace] = useState(false)

  const handleScroll = ()=>{
    const section = document.getElementById("product-section")
    if(section){
      section.scrollIntoView({behavior: "smooth"})
    }
  }

  // total calculation 
  const subtotal = cart.reduce((acc , item)=> acc + item.price * item.quantity , 0)
  const totalItem = cart.reduce((acc , item)=>acc + item.quantity , 0)
  const sheppingFee = totalItem * 2 ; 
  const total = subtotal + sheppingFee;

  useEffect(()=>{
    const changeNavbar = ()=>{
      SetIsScroll(window.scrollY > 10)
    }
    window.addEventListener("scroll" , changeNavbar)
  } , [])

  const handlePanel = (tabName)=>{
     setActivePanel((prev)=>(
      prev === tabName ? null : tabName
     ))
  }

  const increamentQuantity = (product)=>{
    setCart(cart.map((item)=>
      item.id === product.id ?
      {...item , quantity : item.quantity + 1}: item
     ))
    
  }

   const deacreamentQuantity = (product)=>{
    setCart(cart.map((item)=>
      item.id === product.id && item.quantity > 1 ?
      {...item , quantity : item.quantity - 1}: item
     ))
    
  }

  const handleClose = ()=> setActivePanel(null)

  const addToCart = (product)=>{

    const itemAlreadAded = cart.find((item)=> item.id === product.id)
  
    if(itemAlreadAded){
      alert("Item is already add to cart")
      return;
    }

    setCart([...cart , {...product , quantity: 1}])

  }

  // wishlist fucntion 
  const addToWishlist = (product)=>{
    setWishlist([...wishlist , product])
  }

  const deleteItem = (product)=>{
    
    setCart(cart.filter((item)=> item.id !== product.id))
  }


  return (
    <div>
      <Navbar handleScroll = {handleScroll} setSearch = {setSearch} isScroll = {isScroll} handlePanel = {handlePanel} totalItem = {totalItem} />

      <Banner />

      <Products 
        search = {search}
        addToCart = {addToCart}
        addToWishlist = {addToWishlist}
      />

      <Cart 
        activePanel = {activePanel}
        handleClose = {handleClose}
        cart = {cart}
        deleteItem = {deleteItem}
        increamentQuantity = {increamentQuantity}
        deacreamentQuantity = {deacreamentQuantity}
        subtotal = {subtotal} 
        total = {total}
        sheppingFee = {sheppingFee}
        setOrderSummery = {setOrderSummery}
      />

      <Wishlist 
        activePanel = {activePanel}
        handleClose = {handleClose} 
        wishlist = {wishlist}
      />

      {
        orderSummery &&
        <OrderSummary
          total = {total} 
          subtotal = {subtotal}
          cart = {cart}
          sheppingFee = {sheppingFee}
          setOrderPlace = {setOrderPlace}
          setOrderSummery = {setOrderSummery}
          setCart = {setCart}
        />
      }
      
      {
        orderPlace &&
        <OrderPlaced
        setOrderPlace = {setOrderPlace}
        />
      }

    </div>
  )
}

export default Home
