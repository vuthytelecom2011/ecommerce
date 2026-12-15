import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router'
import useFetch from '../hook/useFetch'
import Loading from '../components/Loading'

function Home() {

    const { data, error, loading } = useFetch("https://fakestoreapi.com/products")

    if (error) {
        return <div>{error}</div>
    }

    if (loading) {
        return <Loading />
    }


    return (
        <>
            {/* Hero */}
            <section className='bg-primary text-white py-47 p-public'>
                <h1 className=' uppercase font-bold text-6xl mb-3'>descover amazing Products</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus voluptate id tempore corporis iure <br /> eligendi inventore laboriosam cumque enim officia? Libero cum similique facilis perspiciatis?</p>
                <div className='mt-8'>
                    <button className='btn-navbar bg-secondary text-primary font-medium px-5 '>Shop Now</button>
                </div>
            </section>

            {/* product card */}
            <section className='bg-secondary py-13 p-public'>
                <h3 className='font-bold text-center text-4xl'>Feacture Products</h3>

                <div className=' mt-6 gap-4 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>

                    {
                        data.map((item) => (
                            <Link to={`/products/${item.id}`} key={item.id} className='bg-white shadow-lg rounded-lg p-5'>
                                <img className='w-full h-[280px] object-contain p-4 border rounded' src={item.image} alt="" />

                                <div className='text-center mt-2'>
                                    <p className=' line-clamp-1'>{item.title}</p>
                                    <p className='text-red-600 font-bold mt-2'>${item.price}</p>
                                </div>
                            </Link>
                        ))
                    }

                </div>
            </section>
        </>
    )
}

export default Home