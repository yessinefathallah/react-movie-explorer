export default function Add({ movies, onAdd }) {
  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const movie = Object.fromEntries(new FormData(form))
    movie.title = movie.title.trim()
    const duplicate = movies.some(item => item.title.toLowerCase() === movie.title.toLowerCase())
    const field = form.elements.namedItem('title')
    if (!movie.title || duplicate || ['.', '..'].includes(movie.title)) {
      field.setCustomValidity(duplicate ? 'This title is already in the list.' : 'Enter a movie title.')
      field.reportValidity()
      return
    }
    movie.rating = Number(movie.rating)
    onAdd(movie)
    form.reset()
  }

  return (
    <details>
      <summary>Add a movie</summary>
      <form onSubmit={submit}>
        <label>Title<input name="title" required onInput={e => e.target.setCustomValidity('')} /></label>
        <label>Rating out of 10<input name="rating" type="number" min="0" max="10" step="0.1" required /></label>
        <label>Description<input name="description" /></label>
        <label>Poster URL<input name="posterURL" type="url" pattern="https://.+" placeholder="https://…" /></label>
        <label>YouTube embed URL
          <input name="trailer" type="url" pattern="https://www\.youtube\.com/embed/.+"
            placeholder="https://www.youtube.com/embed/…" />
        </label>
        <button type="submit">Add movie</button>
      </form>
    </details>
  )
}
