import React, { useEffect } from 'react'
import "./pages/Home/Home.jsx"
import Home from './pages/Home/Home'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player.jsx'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase.js'
import { ToastContainer, toast } from 'react-toastify';



const App = () => {
  const navigate=useNavigate();
  useEffect(()=>{
    onAuthStateChanged(auth ,async(user)=>{
      if (user){
        console.log("Logged In");
        navigate("/");
      }
      else{
        console.log("Logged Out");
        navigate("/Login")
      }
    })
  },[])
  return (
    <div>
      <ToastContainer theme='dark'/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/Login' element={<Login/>}></Route>
        <Route path='/player/:id' element={<Player/>}></Route>
      </Routes>
    </div>
  )
}

export default App