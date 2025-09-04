import React, { useState } from 'react';

function Condition() {
  const [num, setNum] = useState(0);
  return (
    <div>
      <h1>Number: {num}</h1>
      <h2>{num % 2 === 0 ? 'even number' : 'odd number'}</h2>
      <button onClick={() => setNum(num + 1)}>Increment</button>
      <button onClick={() => {if(num>0) setNum(num - 1)}}>decrement</button>
    </div>
  );
}

export default Condition;
