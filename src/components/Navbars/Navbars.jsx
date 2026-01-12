import React, { useEffect, useState } from 'react'
import "./Navbars.css"
import logo from "../../assets/logo.png"
import search from "../../assets/search_icon.svg"
import bell from "../../assets/bell_icon.svg"
import profile from "../../assets/profile_img.png"
import caret from "../../assets/caret_icon.svg"
import { logout } from '../../firebase'

const Navbars = () => {
const [isScrolled, setIsScrolled] = useState(false)

useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50)
  }
  window.addEventListener("scroll", handleScroll)
  return () => window.removeEventListener("scroll", handleScroll)
}, [])


  return (
    <div className={`Navbars ${isScrolled ? "scrolled" : ""}`}>
      <div className="Navbar_left">
        <img src={logo} alt='' />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>Popular</li>
          <li>My List</li>
          <li>Browse by Language</li>
        </ul>
      </div>

      <div className="Navbar_right">
        <img src={search} alt='' className='icons'/>
        <p>Children</p>
        <img src={bell} alt='' className='icons'/>
        <div className='Navbar_profile'>
          <img src={profile} alt='' className='profile'/>
          <img src={caret} alt=''/>
          <div className='Dropdown'>
            <p onClick={()=>{logout()}}>Sign out</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbars
