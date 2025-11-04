import { Navigate, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Navbar from "./components/Navbar"
import Login from "./pages/Login"
import College from "./pages/College"
import Student from "./pages/Student"
import Teacher from "./pages/Teacher"
import HOD from "./pages/HOD"



const App = () => {
  return (
    <>
      {/* <Navbar/> */}
      <Routes>
        
        <Route element={<Navbar/>}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
        </Route>
       
        {/* <Route path="/*" element={<h1 >Page not found</h1>} /> */}

        <Route path="/college" element={<College />}>
          <Route index element={<Student/> } />
          <Route path="teacher" element={<Teacher/> } />
          <Route path="hod" element={<HOD/> } />
        </Route>


        {/* <Route path="/*" element={<Navigate to={'/login'}/>} /> */}
        
    </Routes>
    </>
  )
}

export default App