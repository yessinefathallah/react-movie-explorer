export default function Filter({ filters, onChange }) {
  return (
    <form role="search" onSubmit={event => event.preventDefault()}>
      <label>Search by title
        <input type="search" value={filters.title}
          onChange={event => onChange({ ...filters, title: event.target.value })} />
      </label>
      <label>Minimum rating
        <input type="number" min="0" max="10" step="0.1" value={filters.rating}
          onChange={event => onChange({ ...filters, rating: event.target.value })} />
      </label>
      <button type="button" onClick={() => onChange({ title: '', rating: '' })}>
        Clear filters
      </button>
    </form>
  )
}
