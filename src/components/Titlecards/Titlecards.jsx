import React, { useRef, useState, useEffect } from 'react'
import "./Titlecards.css"
import { Link } from 'react-router-dom'

const Titlecards = ({ title, category }) => {
  const [apidata, setApidata] = useState([])
  const cardref = useRef()

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0OTM4NzJmY2NiNjY2Y2ZmMDg4MGY4Yjk1NDE0NGNjOCIsIm5iZiI6MTc2NzcxMzIwMi41MTIsInN1YiI6IjY5NWQyOWIyNmE2M2Q4NGYwMTI0ZDBmZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.4xOOAAVzr3CKpRb9ov8LD97JqmVqustVIAM6_jBeiTI'
    }
  }


  const handleWheel = (event) => {
    event.preventDefault()
    cardref.current.scrollLeft += event.deltaY
  }

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category || "now_playing"}?language=en-US&page=1`,
      options
    )
      .then(res => res.json())
      .then(res => setApidata(res.results || []))
      .catch(err => console.error(err))

    const element = cardref.current
    element.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      element.removeEventListener('wheel', handleWheel)
    }
  }, [category])

  return (
    <div className='Titlecards'>
      <h2>{title || 'Now Playing'}</h2>

      <div className='cards-list' ref={cardref}>
        {apidata.map((card) => (
          <Link
            to={`/player/${card.id}`}
            className='card-data'
            key={card.id}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
              alt={card.title || card.name}
            />
            <p className="card-title">
              {card.title || card.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Titlecards
