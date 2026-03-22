import React from 'react'
import { useParams } from 'react-router-dom'
import { MoviesData } from '../utils/constant/MoviesData.js'
const MovieDetail = () => {
  // console.log(useParams());
  const { id } = useParams();
  // console.log(id);

  const singleMovie = MoviesData.find((movie) => {
    return movie.id === parseInt(id);
  });
  console.log(singleMovie);

  if (!singleMovie) return <div className="container"><h1>Movie not found</h1></div>;

  const { title, year, rating, genre, director, imgurl, description } = singleMovie;

  return (
    <div className="detail-wrapper">
      <div className="detail-bg" style={{ backgroundImage: `url(${imgurl})` }}></div>

      <div className="detail-card">
        <img src={imgurl} alt={title} className="detail-img" />

        <div className="detail-content">
          <h1>{title}</h1>

          <div className="detail-meta">
            <span>{year}</span>
            <span className="detail-rating">IMDb {rating}</span>
            <span>{genre.join(" • ")}</span>
          </div>

          <p className="detail-desc">
            {description || "No description available for this movie. Imagine a thrilling plot here!"}
          </p>

          <p><strong>Director:</strong> {director}</p>

          <button style={{
            marginTop: '1rem',
            padding: '10px 20px',
            backgroundColor: 'var(--primary)',
            border: 'none',
            borderRadius: '4px',
            color: 'white',
            cursor: 'pointer',
            fontWeight: 'bold',
            width: 'fit-content'
          }} onClick={() => window.history.back()}>
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default MovieDetail
