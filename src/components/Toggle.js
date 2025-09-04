import React, { useState } from 'react'

function Toggle () {
    const[isDark,setDark]=useState(false);
  return (
    <div style={{
        backgroundColor: isDark ?'#050505':'#ffff',
        color: isDark ? '#ffff' :'#050505',
        height: '100vh',
        textAlign: 'center',
        paddingTop: '50px'
    }}>
        <button onClick={()=> setDark(!isDark)}>Toggle theme</button>

        <h1>Heeyyy Dudee!</h1>
        <h2>{isDark? 'dark theme' : 'light theme'}</h2>
      
    </div>
  )
}

export default Toggle
