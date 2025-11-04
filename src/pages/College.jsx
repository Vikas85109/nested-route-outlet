import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const College = () => {
  return (
    <div>
      <h1>College Details</h1>

      <div style={{display:"flex", gap:"20px"}}>
        <NavLink to=''>Student</NavLink>
        <NavLink to='teacher'>Teacher</NavLink>
        <NavLink to='hod'>HOD</NavLink>
        <NavLink to='/'>Back to Home</NavLink>
      </div>
      <Outlet/>

    </div>
  )
}

export default College