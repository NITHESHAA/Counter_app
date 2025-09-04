// import React, { useState } from 'react'

// function Counter() {
// //syntax for state
// const[count,setCount]=useState(0);
// const decrement=()=>{
//     if(count>0){
//         setCount(count-1);
//     }
// }

// return(
//     <div>
//         <h1>count: {count}</h1>
//         <button onClick={()=>setCount(count+1)}>Increment</button>
//         <button onClick={decrement} style={{marginLeft: "5px"}}>Decrement</button>
//     </div>
// )
// }
// export default Counter

import React, { useState } from 'react'

function Counter() {
    const [count,setCount]=useState(0);
    const Increment=()=>{
        setCount (count + 1);
    }
    const decrement=()=>{
        if ( count>0){
        setCount (count - 1);
    }
}
  return (
    <div>
      <h1>count:{count}</h1>
      <button onClick={Increment}>Increment</button>
      <button onClick={decrement}>decrement</button>
    </div>
  )
}

export default Counter

