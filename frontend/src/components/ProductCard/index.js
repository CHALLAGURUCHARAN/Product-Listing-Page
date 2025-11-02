import { useState,useEffect } from "react"
import './index.css'
const ProductCard=()=>{
    const [dataList,setDatalist]=useState([])
    useEffect(()=>{
       const getProductItems=async ()=>{
        const url='https://fakestoreapi.com/products'
        const options={
            method:'GET',
        }
        const response=await fetch(url,options)
        if (response.ok){
            const data= await response.json()
            console.log(data)
            setDatalist(data)
        }
       }
       getProductItems()
    },[])
    return(
            <ul className="products-container">
                {dataList.map(eachItem=>(
                    <li key={eachItem.id} className="item">
                        <div className="proitem">
                            <img src={eachItem.image} className="imait"/>
                            <h6>{eachItem.title}</h6>
                        </div>
                    </li>
                ))}
            </ul>
    )
}
export default ProductCard