import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Personagem() {
  const [personagens, setPersonagens] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getPersonagens();
  }, []);

  const getPersonagens = async () => {
    const response = await axios.get("https://api.disneyapi.dev/character");
    setPersonagens(response.data.data);
  };

  const openPersonagem = (personagem) => {
    navigate('/sobre', { state: { personagens: personagem } });
  };

  return (
    <div className="personagens-list">
      {personagens.map(personagem => (
        <div
          key={personagem._id}
          className="personagem-card"
          onClick={() => openPersonagem(personagem)}
        >
          <img src={personagem.imageUrl} alt={personagem.name} />
          <p>{personagem.name}</p>
        </div>
      ))}
    </div>
  );
}

export default Personagem;
