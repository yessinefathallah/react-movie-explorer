import { Link, useParams } from 'react-router-dom'

export default function Trailer({ movies }) {
  const { title } = useParams()
  const movie = movies.find(item => item.title === title)

  return (
    <section>
      <h2>{movie ? movie.title : 'Movie not found'}</h2>
      {movie?.trailer ? (
        <iframe title={movie.title + ' trailer'} src={movie.trailer} allowFullScreen />
      ) : (
        <p>{movie ? 'No trailer available.' : 'This movie is not in the current list.'}</p>
      )}
      <Link to="/">Back to movies</Link>
    </section>
  )
}
