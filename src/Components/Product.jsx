import React, { useEffect, useState } from 'react'
import ProductsList from './ProductsList';
import axios from 'axios';
const Product = () => {
    const [response,setResponse] = useState([]);
    useEffect(()=>{
     axios.get('https://fakestoreapi.com/products')
        .then((response)=>{
       setResponse(response?.data)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])
  return (
    <div>
        <ProductsList  products={response}/>
    </div>
  )
}

export default Product
