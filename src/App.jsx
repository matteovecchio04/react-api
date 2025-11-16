import { useEffect, useState } from 'react'
import axios from "axios"

export default function App() {
  const [attori, setAttori] = useState([])
  const [attrici, setAttrici] = useState([])
  const callAttori = "https://lanciweb.github.io/demo/api/actors/"
  const callAttrici = "https://lanciweb.github.io/demo/api/actresses/"

  function fetchActors() {
    axios
      .get(callAttori)
      .then((resp) => {
        setAttori(resp.data)
        console.log(resp.data)

      })

  }
  useEffect(fetchActors, [])


  function fetchActress() {
    axios
      .get(callAttrici)
      .then((resp) => {
        setAttrici(resp.data)
        console.log(resp.data)

      })

  }
  useEffect(fetchActress, [])

  const allActors = [...attori, ...attrici]

  return (
    <>
      <h1 className='text-center'>Attori e Attrici</h1>

      <div className='grid'>
        {allActors.map((person) => (
          <div className="card" key={person.id}>
            <img className="card-img-top" src={person.image} alt="..." />
            <div className="card-body">
              <h4 className="card-title">{person.name}</h4>
              <p className="card-text"><strong>Birth year:</strong> {person.birth_year}</p>
              <p className="card-text"><strong>Died in:</strong> {person.death_year}</p>
              <p className="card-text"><strong>{person.nationality}</strong></p>
              <p className="card-text"><strong>Biography:</strong> {person.biography}</p>
              <p className="card-text"><strong>Most known for:</strong> {person.awards}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}