import { useState } from 'react'
import './App.css'
import MovieList from './components/MovieList'
import Add from './components/Add';
import Filter from './components/Filter';
import { Route, Routes } from 'react-router-dom';
import Trailer from './components/Trailer';

function App() {
const[movies,setMovies]=useState(
  [
    {
      title:"The pianist" ,
      description:"The Pianist is a 2002 biographical war drama directed by Roman Polanski, starring Adrien Brody" , 
      posterURL:"https://upload.wikimedia.org/wikipedia/en/a/a6/The_Pianist_movie.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
      rating:9,
      trailer:"https://www.youtube.com/embed/BFwGqLa_oAo?si=E0Ko3mtk1dg4u4kF"

      
    },
    {
      title:"Fight Club" ,
      description:"Fight Club is a 1999 psychological drama film directed by David Fincher and based on Chuck Palahniuk's 1996 novel of the same name" , 
      posterURL:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxnNDrJNgxA5hZPfuhD6Shb7wmNdvJ_lJe90KTII7vbQ&s=10",
      rating:9 , 
      trailer:"https://www.youtube.com/embed/qtRKdVHc-cE?si=VsP5P1vO4BvyYmSF"
      
    },
    {
      title:"Interstellar" ,
      description:"Interstellar is a 2014 epic science fiction film directed by Christopher Nolan that follows a team of astronauts who travel through a wormhole near Saturn to find a new home for humanity." , 
      posterURL:"https://miro.medium.com/1*hhiYiYFvsgBvHWSXTgEs7w.jpeg",
      rating:9,
      trailer:'https://www.youtube.com/embed/zSWdZVtXT7E?si=s97BsMaePeStAdE_'
      
    }
  ]
)
const[filteredMovies,setFilteredMovies]=useState(movies)


  return(
  <div>
    <h2>Movie App</h2>
  <Routes>
    <Route path='/' element={<>  
    <MovieList movies={filteredMovies} />
    <Add movies={movies} setMovies={setMovies} setFilteredMovies={setFilteredMovies} />
  <Filter 
  setFilteredMovies={setFilteredMovies} movies={movies}
      /></>} />
    <Route path="/movies/:title" element={<Trailer movies={movies}/>} />

  </Routes>
    
  </div>
  )  
}

export default App
