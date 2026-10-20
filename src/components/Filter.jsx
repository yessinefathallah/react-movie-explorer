
import { useRef, useState } from 'react';
export default function Filter({setFilteredMovies,movies}) {
    const [title,setTitle]=useState('')
    const [rating,setRating]=useState('')
    const search=()=>{
        setFilteredMovies(movies.filter(movie=>movie.title.toLowerCase().trim().includes(title.toLowerCase().trim()) && movie.rating>=rating))
    }
return (
    <div>
    <input
        type="text"
        placeholder="Filter by title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
    />
    <input
        type="number"
        placeholder="Filter by rate..."
        value={rating}
        onChange={(x) => setRating(x.target.value)}
    />
    <button type="button" onClick={search}>aa</button>
    </div>
);
}