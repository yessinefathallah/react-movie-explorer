import React, { useState } from 'react';
import MovieCard from './MovieCard';
export default function MovieList({movies}) {
return (
    <div>
    <h2>Movie List</h2>
    {movies.map((movie,i) => (
        <MovieCard key={i} movie={movie} />
    ))}
    </div>
    
);
}