import { useRef, useState } from 'react';
import MovieCard from './MovieCard';
import React from 'react'
export default function Add({ movies,setMovies , setFilteredMovies }) {
const title = useRef();
const description = useRef();
const rating = useRef();
const posterURL = useRef();
const trailer = useRef();
const ratingChanged = (newRating) => {
    console.log(newRating)
}
function addmo(event) {
    event.preventDefault();
    setMovies(  [
    ...movies,{title:title.current.value,
        description:description.current.value,
        rating:rating.current.value,
        posterURL:posterURL.current.value,
        trailer:trailer.current.value
        
    }
    ])
    setFilteredMovies( [
    ...movies,{title:title.current.value,
        description:description.current.value,
        rating:rating.current.value,
        posterURL:posterURL.current.value,
        trailer:trailer.current.value

    }
    ])
}
return (
    <div>
    <form onSubmit={addmo}>
    <input ref={title} placeholder="Title" required />
    <input ref={description} type="text" placeholder="description"  />
    <input ref={rating} type="number" placeholder="rating"  />
    <input ref={posterURL} type="img" placeholder="image" />
    <input ref={trailer} type="vid" placeholder="trailer" />

    <button type="submit">Add</button>
    </form>
    </div>
)}; 
// function rate() {

//     const ratingChanged = (newRating) => {
//     console.log(newRating)
// }
// render(<ReactStars
// count={5} 
// onChange={ratingChanged} 
// size={24} 
// color2={'#ffd700'} />,
// document.getElementById('where-to-render')
// );
// }
