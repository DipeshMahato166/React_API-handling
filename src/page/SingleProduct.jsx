import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const SingleProduct = () => {
    //   console.log(useParams())
      const {id}=useParams()
      console.log(id);
      



   const API= `https://fakestoreapi.com/products/${id}`

    const [data, setData]=useState({})
    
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
  <h1>single product </h1>
 
   <div>
    <li>{data.title}</li>
   <img src={data.image} alt="" />
    <li></li>
    <li></li>
  </div> 
  </>
  )
}

export default SingleProduct