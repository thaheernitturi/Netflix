import React from 'react'
import "./Home.css"
import Navbars from '../../components/Navbars/Navbars'
import hero_banner from "../../assets/hero_banner.jpg"
import title from "../../assets/hero_title.png"
import play from "../../assets/play_icon.png"
import info from "../../assets/info_icon.png"
import Titlecards from '../../components/Titlecards/Titlecards'
import Footer from '../../components/Footer/Footer'

const Home = () => {
  return (
    <div className='home'>
      <Navbars/>

      {/* HERO SECTION */}
      <div className='hero'>
        <img src={hero_banner} alt="" className='banner'/>

        <div className='captions'>
          <img src={title} alt='' className='title'/>

          <p>
            Hakan is a young shopkeeper whose modern world gets turned upside down
            when he learns that he is connected to a secret ancient order.
          </p>

          <div className='buttons'>
            <button className='play'>
              <img src={play} alt='' /> Play
            </button>
            <button className='info'>
              <img src={info} alt='' /> More Info
            </button>
          </div>
        </div>
      </div>

      {/* MOVIE ROWS */}
      <div className='more-cards'>
        <Titlecards/>
        <Titlecards title={'New on Netflix'}/>
        <Titlecards title={'popular'} category={"popular"}/>
        <Titlecards title={'Top Rated'} category={"top_rated"}/>
        <Titlecards title={'Upcoming'} category={"upcoming"}/>
        <Titlecards title={'TV Shows'}/>
      </div>
      <Footer/>
    </div>
  )
}

export default Home
