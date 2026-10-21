import { useState } from 'react';
import { Link, Route } from 'react-router-dom';
import MovieList from './MovieList';

export default function MovieCard({ movie }) {
return (
    <Link to={`/movies/${movie.title}`}>
    <p>
        {movie.description}
    </p>
    <img src={movie.posterURL} />
    <p>
        {movie.rating}
    </p>
    <p>
        src={movie.trailer}
    </p>
    </Link>
);
}