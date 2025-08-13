import React from 'react'
import  './index.css'
export default function Button() {
    // inline- css
    const style ={
backgroundColor: "hsl(200, 100%, 50%)",
  color: "white",
  padding: "10px 20px",
  borderRadius: "5px",
  border: "none",
  margin: "10px",
  cursor: "pointer",
    }

  return (
    <button style={style}>Click Me</button>
  )
}
