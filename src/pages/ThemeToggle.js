import React, { useState } from 'react'

function ThemeToggle() { 
    const[isDarkmode, setisDarkmode]=useState(false); 
    const themToggle =() =>{
        setisDarkmode(!isDarkmode)
    } 
    const toggleTheme = {
        backgroundColor: isDarkmode?'#333':'#FFF', 
        color: isDarkmode? '#FFF':'#333',
        minHeight: '100vh' ,
        padding: '20px',
    } ; 
    const buttonStyle ={
        padding: '20px',
         backgroundColor: isDarkmode? '#FFF':'#333',
         color: isDarkmode?'#333':'#FFF', 
         border: 'none', 
         borderRadius: '5px',
         marginTop: '20px', 
         cursor: 'pointer' 
         
    }

  return (
    <div style={toggleTheme}>
       <h2>{isDarkmode ? 'Dark Mode':'Light Mode'}</h2> 
       <button style={buttonStyle} onClick={themToggle}>Switch to {isDarkmode ? 'Light Mode':'Dark Mode'}</button>
    </div>
  )
}

export default ThemeToggle
