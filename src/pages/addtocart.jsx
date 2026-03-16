import React, { useContext, useState } from 'react'
import { contextcart } from '../common/contextfile/contextapi'
import { Link } from 'react-router-dom';


export default function Addtocart() {
  const { cartitem, setcartitem } = useContext(contextcart)
  const subtotal = cartitem.reduce((accumulator, v) => accumulator + v.price * v.qty, 0);
  const tax = Number((subtotal * 0.18).toFixed(2));
  const Shipping = 99
  const total = subtotal + tax + Shipping
  console.log(cartitem)

  const remove=(id)=>{
    setcartitem(prev=>prev.filter(v=>v.id !==id ));


  }
  const increaseQty = (id) => {
  setcartitem(prev =>
    prev.map(item =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    )
  )
}
const decreaseQty = (id) => {
  setcartitem(prev =>
    prev.map(item =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    )
  )
}


  return (
    <div>



      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-semibold mb-6">Shopping Cart</h2>


            {cartitem.map(item => (
              <div key={item.id} className="flex items-center gap-4 border-b py-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl" />


                <div className="flex-1">
                  <h3 className="font-medium text-lg">{item.name}</h3>
                  <p className="text-gray-500">₹{item.price}</p>
                </div>


        <div className="flex items-center gap-2">
  <button
    onClick={() => decreaseQty(item.id)}
    className="px-3 py-1 border rounded-lg"
  >
    -
  </button>

  <span>{item.qty}</span>

  <button
    onClick={() => increaseQty(item.id)}
    className="px-3 py-1 border rounded-lg"
  >
    +
  </button>
</div>


                <button onClick={() => remove(item.id)} className="text-red-500 hover:underline">
                  Remove
                </button>
              </div>
            ))}
          </div>


          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow p-6 h-fit">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>


            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>



            <div className="flex justify-between mb-2">
              <span>Tax</span>
              <span>{tax}</span>
            </div>


            <div className="flex justify-between mb-2">
              <span>Shipping</span>
              <span>₹{Shipping}</span>
            </div>



            <div className="flex justify-between font-semibold text-lg border-t pt-4">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

<Link to={'/checkout'}>
   <button className="w-full mt-6 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition">
              Proceed to Checkout
            </button></Link>
         
          </div>
        </div>
      </div>


    </div>
  )
}
