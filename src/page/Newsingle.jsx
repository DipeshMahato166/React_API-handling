import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const Newsingle = () => {

    const { id } = useParams()
    const [data, setData] = useState([])

    const API = `https://fakestoreapi.com/products/${id}`

    const getData = async () => {
        try {

            const res = await axios.get(API)
            console.log(res)
            setData(res.data)
        }
        catch (err) {
            console.log(err);

        }

    }

    useEffect(() => {
        getData();
    }, [])

    return (
        <>
            <h1>Single New</h1>
        
            <ul>{data.title}</ul>
            <ul>{data.price}</ul>
            <ul>{data.category}</ul>
            <img src={data.image} alt="" />
        

        </>
    )
}

export default Newsingle