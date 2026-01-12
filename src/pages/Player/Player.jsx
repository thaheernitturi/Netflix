import React, { useEffect, useState } from 'react'
import "./Player.css"
import backarrow from "../../assets/back_arrow_icon.png"
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {
  const {id}=useParams();
  const navigate=useNavigate();
  const [apidata,setApidata]=useState({
    name:"",
    key:"",
    published_at:"",
    type:""
  });
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0OTM4NzJmY2NiNjY2Y2ZmMDg4MGY4Yjk1NDE0NGNjOCIsIm5iZiI6MTc2NzcxMzIwMi41MTIsInN1YiI6IjY5NWQyOWIyNmE2M2Q4NGYwMTI0ZDBmZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.4xOOAAVzr3CKpRb9ov8LD97JqmVqustVIAM6_jBeiTI'
  }
};

  useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApidata(res.results?.[0] || {}))
  .catch(err => console.error(err));
  },[])
  return (
    <div className='player'>
      <img src={backarrow} alt='' onClick={()=>{navigate(-2)}}/>
      <iframe height='90%' width='90%'
      src={`https://www.youtube.com/embed/${apidata.key}`}
      title='trailer' frameBorder='0' allowFullScreen/>
      <div className='player-info'>
        <p>{apidata.published_at}</p>
        <p>{apidata.name}</p>
        <p>{apidata.type}</p>
      </div>
    </div>
  )
}

export default Player