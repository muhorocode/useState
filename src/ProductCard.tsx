import {useState} from 'react'
 
export function ProductCard({name,image,price}){

  const [count,setCount]=useState(0)
  
  const increment=()=>{
    setCount(count+1)
  }

  const reset=()=>{
    setCount(0)
  }
  return(
  <div style={{border: "1px solid gray", padding: "10px", margin: "10px"}}>
    <h1>{name}</h1>
    <img src={image} alt={name}/>
    <p>Price: ${price}</p>
    <p>Cart:{count}</p>
    <button onClick={increment}>Add to cart</button>
    <button onClick={reset}>Reset cart</button>
  </div>
  )
}