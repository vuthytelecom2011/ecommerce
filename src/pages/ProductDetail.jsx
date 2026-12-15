import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import axios from 'axios'
import { MoveLeft } from 'lucide-react'
import { useNavigate } from 'react-router'
import useFetch from '../hook/useFetch'
import Loading from '../components/Loading'

function ProductDetail() {

    let params = useParams()
    let naviage = useNavigate()

    const { data, error, loading } = useFetch(`https://fakestoreapi.com/products/${params.id}`)

    if (error) {
        return <div>{error}</div>
    }

    if (loading) {
        return <Loading />
    }

    return (
        <div className='px-40 py-15 bg-secondary/50'>
            {/* back */}
            <div>
                <button onClick={() => naviage("/")} className='flex items-center gap-2 cursor-pointer'>
                    <MoveLeft />
                    Back to Home
                </button>
            </div>

            {/* card */}
            <div className='bg-white shadow mt-5 gap-8 grid grid-cols-2 p-10 rounded-2xl'>
                {/* image */}
                <div className='bg-secondary rounded-lg p-7'>
                    <img className='w-full hover:scale-102 duration-300 h-[400px] object-contain' src={data.image} alt="" />
                </div>
                {/* text */}
                <div className=''>
                    <p className='text-blue-600 font-medium uppercase'>{data.category}</p>
                    <p className='text-3xl font-bold my-5'>{data.title}</p>
                    <p>
                        <span className='text-amber-500'>★</span>  {data.rating?.rate} | {data.rating?.count} reviews
                    </p>
                    <p className='my-5 text-3xl font-bold'>${data.price}</p>

                    <hr className='border border-gray-300' />

                    <p className='mt-5'>Description</p>
                    <p className='my-3'>{data.description}</p>

                    <div className='grid grid-cols-2 gap-3 mt-5'>
                        <button className='bg-black p-3 text-white rounded-lg'>Add to Cart</button>
                        <button className='border border-gray-300 p-3 rounded-lg'>Buy Now</button>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default ProductDetail