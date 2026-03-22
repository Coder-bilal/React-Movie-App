import React from 'react'
import { Routes, Route } from 'react-router'
import Movie from './pages/Movie.jsx'
import MovieDetail from './pages/MovieDetail.jsx'
import Header from './Component/Header/Header.jsx'

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Movie />} />
        <Route path="/movie" element={<Movie />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="*" element={<div className="container"><h1>404: Page Not Found</h1></div>} />
      </Routes>
    </div>
  )
}

export default App
