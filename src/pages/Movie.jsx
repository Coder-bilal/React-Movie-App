import React from 'react'
import './page.css'
import Card from '../Component/common/Card.jsx'
import { MoviesData } from '../utils/constant/MoviesData.js'

const Movie = () => {

  const handleClick = () => {
    console.log(hello);

  }
  return (
    <div className='movie-wrapper'>
      {MoviesData.map((item) => (
        <Card key={item.id} data={item} />
      ))}

      {/* <button onClick={handleClick}>Click Me</button> */}

    </div>
  )
}

export default Movie
