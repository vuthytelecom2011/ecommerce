import React, { useEffect, useState } from 'react'
import axios from 'axios'

const useFetch = (url) => {

    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        async function fetchData(){
            try{
                let response = await axios.get(url)
                setData(response.data)

            } catch(err){
                setError("Can not get data!")
            } finally{
                setLoading(false)
            }
        }

        fetchData()

    }, [])

    // key : value
    return {
        data,
        error,
        loading
    }
}

export default useFetch