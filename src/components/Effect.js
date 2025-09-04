import React, { useEffect, useState } from 'react'

function Effect() {
    //state variable
    const[name, setName]=useState('');

useEffect(()=>{
    const saved = localStorage.getItem('name');
    if(saved)setName(saved);
},[]
);

    const handleChange =(e)=>{
        setName(e.target.value);
        localStorage.setItem('name',e.target.value);
    }
  return (
    <div>
      <input type='text' placeholder='enter your name' value={name} onChange={handleChange}></input>
      <p>hello, {name || 'stranger' }</p>
    </div>
  )
}

export default Effect
