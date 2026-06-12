import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from "react-router-dom"
const FetchAPI = () => {

    const API= "https://fakestoreapi.com/products/"

    const [data, setData]=useState([])
    
    const getData= async()=>{
        try{

            const res= await axios.get(API)
            console.log(res)
            setData(res.data)
        }
        catch(error){
            console.log(error);
            
        }
    }


    useEffect(()=>{
        getData ();
    },[])

  return (
  <>
  <h1>list of products </h1>
  {
    data.map((d)=>{
        return(
            <Link to={`/products/${d.id}`} key={d.id}>
            <div className='grid grid-cols-4 border bg-red-100 gap-10'>
                <li>{d.title}</li>
                <li>{d.category}</li>
                
            </div>
            </Link>
        )
    })
  }
  {/* <div>
    <li>{data.title}</li>
   <img src={data.image} alt="" />
    <li></li>
    <li></li>
  </div> */}
  </>
  )
}

export default FetchAPI