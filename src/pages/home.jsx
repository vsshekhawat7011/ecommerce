import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from './card'

export default function home() {
    const [data, setdata] = useState([])
    const [women, setwomen] = useState([])

    let products = () => {
        axios.get('https://www.wscubetech.co/ecommerce-api/products.php?limit=4&categories=mens-shirts')
            .then((res) => {
                setdata(res.data.data)
            })
        axios.get('https://www.wscubetech.co/ecommerce-api/products.php?limit=4&categories=Tops')
            .then((res) => {
                setwomen(res.data.data)
            })



    }
   
    useEffect(() => {
        products()

    }, []);


    return (
        <div>
            <div className='text-center py-6'>
                <h1 className='font-bold text-3xl'>Celebration wear for Men</h1>
                <p className='py-3'>Welcome to Bagtesh Fashion Buy Indian Men's Ethnic suits, Tuxedos, Sherwanis, Nehru jacket, Jodhpurs pants, Blazers, Shirts and much more.</p>
            </div>
            <div className='grid grid-cols-4 gap-5 px-4'>
                {data.map((v, i) => {
                    return (
                     <Card id={v.id} slug={v.slug} name={v.name} image={v.image} rating={v.rating} price={v.price} />

                    )


                })}







            </div>



            <div className='text-center py-6'>
                <h1 className='font-bold text-3xl'>Celebration wear for Women</h1>
                <p className='py-3'>Beautiful collection of Lehenga cholis, Sarees, Salwar suits for engagement, wedding and other ethnic occasions.</p>
            </div>
            <div className='grid grid-cols-4 gap-5 px-4'>
                {women.map((v, i) => {
                    return (
                      <Card id={v.id} slug={v.slug} name={v.name} image={v.image} rating={v.rating} price={v.price} />
                    )


                })}







            </div>
        </div>


    )
}
