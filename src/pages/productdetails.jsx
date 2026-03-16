import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Productdetails() {
  const { slug } = useParams('')
  const [productdet, setproductdet] = useState([])
  const [multi,setmulti]=useState([])
  const [mainimage,setmainimage]=useState()
  console.log("d",mainimage)
  let product = () => {
    axios.get(`https://www.wscubetech.co/ecommerce-api/productdetails.php?slug=${slug}`)
      .then((res) => {
        setproductdet([res.data.product])
        setmulti(res.data.product.multiple_images)
      })


  }
  useEffect(() => {
    product()
  }, [slug]);

  return (
    productdet.map((v, i) => {
      return (
      <section className="max-w-7xl mx-auto px-6 py-12" key={i}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="border rounded-2xl p-6 bg-white shadow-sm">
              <img
                src={mainimage||v.image}
                alt="Product"
                className="w-full h-[420px] object-contain rounded-xl"
              />
            </div>


            <div className="flex gap-4 mt-4">
              {multi.map((img,i) => (
                <div
                  key={i}
                  className="w-20 h-20 border rounded-xl p-2 cursor-pointer hover:border-blue-500"
                >
                  <img onClick={(e)=>setmainimage(img)}
                    src={img}
                    alt="thumb"
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>


          <div className="space-y-6">


            <h1 className="text-3xl font-extrabold text-gray-900">
              {v.name}
            </h1>


            <div className="flex items-center gap-3">
              <div className="flex text-yellow-400 text-lg">
             {v.rating}
              </div>
              <span className="text-sm text-gray-500">(245 reviews)</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-gray-900">₹{v.price}</span>
             
              <span className="text-sm font-semibold text-green-600">{v.discount_percentage}% Off</span>
            </div>


            <p className="text-gray-600 leading-relaxed">
            {v.description}
            </p>


       


            <div className="flex items-center gap-6 mt-6">


              <div className="flex items-center border rounded-xl overflow-hidden">
                <button className="px-4 py-2 text-xl bg-gray-100">−</button>
                <span className="px-6 py-2 font-semibold">1</span>
                <button className="px-4 py-2 text-xl bg-gray-100">+</button>
              </div>


              <button className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
                Add to Cart
              </button>

              <button className="px-6 py-3 rounded-xl border border-gray-300 font-semibold hover:bg-gray-100 transition">
                Buy Now
              </button>
            </div>


            <div className="grid grid-cols-2 gap-6 pt-6 border-t">
              <div>
                <p className="text-sm text-gray-500">Category</p>
                <p className="font-semibold text-gray-800">{v.category_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Brand</p>
                <p className="font-semibold text-gray-800">{v.brand_slug}</p>
              </div>
            </div>

          </div>
        </div>


        <div className="mt-16">
          <div className="flex gap-8 border-b">
            <button className="pb-3 border-b-2 border-blue-600 font-semibold">
              Description
            </button>
            <button className="pb-3 text-gray-500 hover:text-gray-800">
              Specifications
            </button>
            <button className="pb-3 text-gray-500 hover:text-gray-800">
              Reviews
            </button>
          </div>

          <div className="mt-6 text-gray-600 leading-relaxed">
            {v.description}
          </div>
        </div>
      </section>

      )
    })

  );
}
