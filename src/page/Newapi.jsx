import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Newapi = () => {
    const [data,setData]=useState([])

    const API="https://fakestoreapi.com/products/"

    const getData=async()=>{
        try{

            const res= await axios.get(API)
            console.log(res)
            setData(res.data)
        }
        catch(err){
            console.log(err);
            
        }

    }

    useEffect(()=>{
        getData();
    },[])

  return (
    <>
    <h1>name of products</h1>
    <div>
    {
        data.map((item,index)=>{
            return(
                <>
                <Link to={`/new/${item.id}`}>
                    <ul>{item.title}</ul>
                    <ul>{item.price}</ul>
                    <ul>{item.category}</ul>
                    </Link>
                </>
            )
        })
    }
    </div>
    </>
  )
}

export default Newapi