import { Link } from 'react-router-dom'

export default function MovieCard({ movie }) {
  return (
    <article>
      <Link to={'/movies/' + encodeURIComponent(movie.title)}>
        {movie.posterURL && <img src={movie.posterURL} alt="" />}
        <h3>{movie.title}</h3>
      </Link>
      <p>{movie.description}</p>
      <strong>Rating {movie.rating}/10</strong>
    </article>
  )
}
