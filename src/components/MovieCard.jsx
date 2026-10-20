import { useState } from 'react';

export default function MovieCard({ movie }) {
return (
    <div>
    <h3>{movie.title}</h3>
    <p>
        {movie.description}
    </p>
    <img src={movie.posterURL} />
    <p>
        {movie.rating}
    </p>
    </div>
);
}