import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { contextcart } from '../common/contextfile/contextapi'

export default function card({id, slug, image, name, price, rating }) {
    const {cartitem,setcartitem}=useContext(contextcart)
    let addedtocart=()=>{
       
        let cartdata ={
            id:id,
            name:name,
            image:image,
            price:price,
            qty:1

        }
       
        setcartitem([...cartitem,cartdata]);
        toast.success("added successfully")
        
    }
    return (
        <>


            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
                <Link to={`/product/${slug}`}>
                    <img
                        src={image}
                        alt={name}
                        className="w-full h-60 object-contain p-4 bg-gray-50"
                    />
                </Link>

                <div className="p-5 flex flex-col gap-3">
                    {/* Rating */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-yellow-400">
                            {Array.from({ length: 5 }, (_, idx) => (
                                <svg
                                    key={idx}
                                    className={`w-5 h-5 ${idx < Math.round(rating) ? "fill-current" : "text-gray-300"}`}
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                </svg>
                            ))}
                        </div>
                        <span className="text-gray-500 text-sm">{rating}</span>
                    </div>

                    {/* Name */}
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{name}</h3>

                    {/* Price & Add to cart */}
                    <div className="flex items-center justify-between mt-3">
                        <div className='flex items-center '>
                            <span className="text-2xl font-bold text-gray-900">₹{price}</span>
                            <p className="ps-4 text-red-500">₹%Off</p>
                            <p>stock</p>
                        </div>


                        <button onClick={addedtocart} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition shadow-sm">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>

        </>

    )
}
