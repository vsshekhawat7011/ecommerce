import axios from 'axios';
import Card from './card'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

export default function Product() {
  const [show, setshow] = useState(null)
  const [categorys, setcategorys] = useState([])
  const [brands, setbrands] = useState([])
  const [product, setproduct] = useState([])
  const [oncategory, setoncategory] = useState([])
  const [search, setsearch] = useState('')
  const [searchdata, setsearchdata] = useState([])
  const [onbrands, setonbrands] = useState([])
  const [sortdata, setsortdata] = useState('')
  console.log(onbrands)
  let optionhandler = (e) => {
    setsortdata(e.target.value)
  }
  console.log(oncategory)


  let products = () => {


    // {---------------category- name---------------}
    axios.get('https://www.wscubetech.co/ecommerce-api/categories.php')
      .then((res) => {
        setcategorys(res.data.data)
      })


    // {------------------------brands--name-----------------}
    axios.get('https://www.wscubetech.co/ecommerce-api/brands.php')
      .then((res) => {
        setbrands(res.data.data)
      })



    // {---------------------click category-------------------------}
    // if (oncategory != '') {
    //   axios.get(`https://www.wscubetech.co/ecommerce-api/products.php?categories=${oncategory}`)
    //     .then((res) => {
    //       setproduct(res.data.data)

    //     })

    // }
    // {------------------------- click brands-----------------------------}
    // if (onbrands != '') {
    //   axios.get(`https://www.wscubetech.co/ecommerce-api/products.php?brand=${onbrands}`)
    //     .then((res) => {
    //       setproduct(res.data.data)
    //     })

    // }
    // {--------------------------------------product------------------------}

    axios.get(`https://www.wscubetech.co/ecommerce-api/products.php`, {
      params: {
        page: 1,
        limit: 10,
        sorting: sortdata,
        name: search,
        categories: oncategory.join(","),
        brands: onbrands.join(",")

      }

    })
      .then((res) => {
        setproduct(res.data.data)
      })

  }



  useEffect(() => {
    products()
  }, [oncategory, onbrands, searchdata, sortdata, search,]);

  let categoryhandel = (e) => {
    let value = e.target.value;
    const checked = e.target.checked;
    setoncategory((prev) => (
      [...prev, value]
    ))
    console.log(value)
  }

  let brandhandel = (e) => {
    let value = e.target.value;
    let check = e.target.checked;
    setonbrands((prev)=>(
      [...prev,value]
    ))

  }


  const faqs = [
    {
      question: "Categories",
      answer: (<div>
        <ul>{categorys.map((v, i) => {
          return (
            <li key={i}>
              <input type='checkbox' value={v.slug} className='me-4' onChange={categoryhandel}></input>{v.slug}
            </li>

          )
        })}

        </ul>
      </div>)
    },
    {
      question: "Brands",
      answer:
        (
          <div>
            <ul>{brands.map((v, i) => {
              return (
                <li key={i}>
                  <input type='checkbox' className='me-4' value={v.slug} onClick={brandhandel}></input>{v.slug}
                </li>

              )
            })}

            </ul>
          </div>
        )
    },
    {
      question: "Price",
      answer: (
        <div>
          <ul className="space-y-2">
            <li>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="me-4" />
                Rs.0 - Rs.500
              </label>
            </li>

            <li>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="me-4" />
                Rs.501 - Rs.1000
              </label>
            </li>

            <li>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="me-4" />
                Rs.1001 - Rs.1500
              </label>
            </li>

            <li>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="me-4" />
                Rs.1501 - Rs.2500
              </label>
            </li>

            <li>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="me-4" />
                Rs.2501 and more
              </label>
            </li>
          </ul>
        </div>
      )

    },
    {
      question: "Discounted Price",
      answer:
        (
          <ul className="space-y-2">
            <li>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="me-4" />
                0% - 20%
              </label>
            </li>

            <li>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="me-4" />

                21% - 40%
              </label>
            </li>

            <li>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="me-4" />

                41% -60%
              </label>
            </li>

            <li>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="me-4" />

                61% - 80%
              </label>
            </li>

            <li>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="me-4" />

                81% - 100%
              </label>
            </li>
          </ul>
        )
    },
    {
      question: "Rating",
      answer:
        (<ul className="space-y-2">
          <li>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="me-4" />
              1 and more
            </label>
          </li>

          <li>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="me-4" />
              2 and more
            </label>
          </li>

          <li>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="me-4" />
              3 and more
            </label>
          </li>

          <li>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="me-4" />
              4 and more
            </label>
          </li>

          <li>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="me-4" />
              5 and more
            </label>
          </li>
        </ul>)
    }
  ];



  let open = (index) => {
    setshow(show == index ? null : index)
  }


  // {----------------------------------------------------------csspart start here--------------------------------}

  return (
    <section className="max-w-[1280px] mx-auto px-4 py-10">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <h2 className="font-bold text-4xl text-gray-900">New Arrivals</h2>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 w-full md:w-auto">
          {/* Search */}
          <form className="relative w-full md:w-[400px]">
            <input
              type="search"
              onInput={(e) => setsearch(e.target.value)}
              className="w-full p-3 pl-10 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              placeholder="Search"
            />
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-400"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />
              </svg>
            </div>
          </form>

          {/* Sorting */}
          <select
            className="rounded-xl border border-gray-300 p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            onChange={optionhandler}
          >
            <option value={""}>Sort</option>
            <option value={1}>Name: A to Z</option>
            <option value={2}>Name: Z to A</option>
            <option value={3}>Price: Low to High</option>
            <option value={4}>Price: High to Low</option>
            <option value={5}>Discount: Low to High</option>
            <option value={6}>Discount: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full lg:w-[300px] flex-shrink-0">
          {faqs.map((item, i) => (
            <div key={i} className="mb-4 border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <button
                onClick={() => open(i)}
                className="w-full p-4 flex justify-between items-center font-semibold text-gray-800 hover:bg-gray-50 transition"
              >
                <span>{item.question}</span>
                <svg
                  className={`w-5 h-5 transform transition-transform ${show === i ? "rotate-180" : ""}`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </button>
              <div className={`${show === i ? "block" : "hidden"} p-4 text-gray-700`}>
                {item.answer}
              </div>
            </div>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
          {product.map((v, i) => (
             <Card id={v.id} slug={v.slug} name={v.name} image={v.image} rating={v.rating} price={v.price} />
          ))}
        </div>
      </div>
    </section>

  )
}