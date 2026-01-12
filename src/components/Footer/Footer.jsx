import React from 'react'
import "./Footer.css"
import instagram from "../../assets/instagram_icon.png"
import twitter from "../../assets/twitter_icon.png"
import youtube from "../../assets/youtube_icon.png"
import facebook from "../../assets/facebook_icon.png"

const Footer = () => {
  return (
    <div className='Footer'>
      <div className='Footer_icons'>
      <img src={instagram} alt=''/>
      <img src={twitter} alt=''/>
      <img src={youtube} alt=''/>
      <img src={facebook} alt=''/>
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Inverstor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
        <p className='copyright-text'>© 1997-2024 Netflix, Inc.</p>
      </ul>
    </div>
  )
}

export default Footer