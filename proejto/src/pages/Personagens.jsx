import {useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Personagem() {
  const [personagens, setPersonagens] = useState([])
  const navigate = useNavigate()
  const location = useLocation();
  const {sobre} = location.state || {};

  useEffect (()=>{
    getPersonagens();
  },[])

  const getPersonagens = async() => {
    const response = await axios.get("https://api.disneyapi.dev/character")
    setPersonagens(response.data.data)
    console.log(personagens)
  }
    const openPersonagem = (personagens) => {
    navigate('/sobre', {state: {personagens}})
  }

  return (
    <>
      {
        personagens.map(personagem => (
          <li
            key={personagem._id}
            onClick={() => openPersonagem(personagem)}
            style={{ cursor: "pointer", marginBottom: "8px"}}>
            {/* {personagens.name} <img src={personagens.imageUrl} alt="" /> */}
            {personagem.name}
          </li>
        ))
      }
    </>
  )
}

export default Personagem