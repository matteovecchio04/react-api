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


  return (
    <>

    </>
  )
}