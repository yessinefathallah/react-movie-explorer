import { useState } from 'react'
import './App.css'
import MovieList from './components/MovieList'
import Add from './components/Add'
import Filter from './components/Filter'
import { Route, Routes } from 'react-router-dom'
import Trailer from './components/Trailer'

function App() {
  const [movies, setMovies] = useState([
    {
      title: "The Pianist",
      description: "The Pianist is a 2002 biographical war drama directed by Roman Polanski, starring Adrien Brody",
      posterURL: "https://upload.wikimedia.org/wikipedia/en/a/a6/The_Pianist_movie.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
      rating: 9,
      trailer: "https://www.youtube.com/embed/BFwGqLa_oAo?si=E0Ko3mtk1dg4u4kF"
    },
    {
      title: "Fight Club",
      description: "Fight Club is a 1999 psychological drama film directed by David Fincher and based on Chuck Palahniuk's 1996 novel of the same name",
      posterURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxnNDrJNgxA5hZPfuhD6Shb7wmNdvJ_lJe90KTII7vbQ&s=10",
      rating: 9,
      trailer: "https://www.youtube.com/embed/qtRKdVHc-cE?si=VsP5P1vO4BvyYmSF"
    },
    {
      title: "Interstellar",
      description: "Interstellar is a 2014 epic science fiction film directed by Christopher Nolan that follows a team of astronauts who travel through a wormhole near Saturn to find a new home for humanity.",
      posterURL: "https://miro.medium.com/1*hhiYiYFvsgBvHWSXTgEs7w.jpeg",
      rating: 9,
      trailer: 'https://www.youtube.com/embed/zSWdZVtXT7E?si=s97BsMaePeStAdE_'
    }
  ])
  const [filters, setFilters] = useState({ title: '', rating: '' })
  const visibleMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(filters.title.trim().toLowerCase()) &&
    movie.rating >= Number(filters.rating)
  )

  return (
    <main>
      <h1>Movie Explorer</h1>
      <Routes>
        <Route path="/" element={
          <>
            <Filter filters={filters} onChange={setFilters} />
            <MovieList movies={visibleMovies} />
            <Add movies={movies} onAdd={movie => setMovies([...movies, movie])} />
          </>
        } />
        <Route path="/movies/:title" element={<Trailer movies={movies} />} />
        <Route path="*" element={<Trailer movies={movies} />} />
      </Routes>
    </main>
  )
}

export default App
