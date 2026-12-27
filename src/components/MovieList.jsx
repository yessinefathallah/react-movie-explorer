import MovieCard from './MovieCard'

export default function MovieList({ movies }) {
  if (!movies.length) return <p>No movies match these filters.</p>
  return (
    <div className="movies">
      {movies.map(movie => <MovieCard key={movie.title} movie={movie} />)}
    </div>
  )
}
