import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Trailer = ({movies}) => {
const {title}=useParams()
const movie=movies.find(el=>el.title==title)
const navigate=useNavigate()
console.log(movie)
return (
    <div>
    <h1>{title}</h1>
    <iframe
    src={movie.trailer}
    width="300px"
    height="250px"
    />
    <button type="button" onClick={()=>navigate("/")}>Click</button>
    </div>
)
}

export default Trailer
