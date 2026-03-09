import React from 'react'
import {Link} from "react-router-dom"
function Navbar() {
  return (
    <nav style={{display:'flex',gap:"20px"}}>
        <h1 style={{color:"whitesmoke"}}>Welcome</h1>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
    </nav>
  )
}

export default Navbar
