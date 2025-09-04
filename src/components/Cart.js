import React, { useState } from 'react'
import watch from '../images/watch.jpg'

function Cart() {
    const[count, setCount] = useState(0);
    const Increment=()=>{
        setCount (count+1);
    }
    const decrement=()=>{
        if(count>0){
        setCount (count-1);
    }
}
  return (
    <div>
        <img src={watch} alt='watch'/>
        <p>Mens Watches - Buy Watches for Men Online at 
            <br/>the best price in India. Explore the wide variety 
            <br/>of stylish collection of wrist watches at Titan.</p>
          
      {/* <button onClick={Increment}>+</button>
        <p><button></button>{count}</p>
            <button onClick={decrement}>-</button> */}
             <div style={{ display: "flex", alignItems: "center" }}>
      <button onClick={() => setCount(count > 1 ? count - 1 : 1)}>-</button>
      <span style={{ margin: "0 10px" }}>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>

    </div>
  )
}

export default Cart
