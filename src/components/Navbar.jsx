
import { Link, Outlet } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <div style={{display:"flex", gap:"10px",marginBottom:"20px"}}>
      <div><Link to={'/'}>Home</Link></div>
      <div> <Link to={'/about'}>About</Link></div>
      <div> <Link to={'/login'}>Login</Link></div>
      <div> <Link to={'/college'}>College</Link></div>
      
      </div>
      <Outlet/>
      </>
  )
}

export default Navbar