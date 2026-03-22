import React from 'react'
import './Card.css'
import { useNavigate } from 'react-router-dom';

const Card = ({ data }) => {
  const { id, title, year, imgurl } = data; // Assuming data has 'imgurl'
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movie/${id}`);
  }

  return (
    <div className='card-wrapper' onClick={handleClick}>
      <div className="card-img-container">
        {/* Fallback image if imgurl is missing */}
        <img
          src={imgurl || "https://via.placeholder.com/300x450?text=No+Image"}
          alt={title}
          className="card-img"
        />
      </div>
      <div className='card-content'>
        <h1>{title}</h1>
        <p>{year}</p>
      </div>
    </div>
  )
}

export default Card
