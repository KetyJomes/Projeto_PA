import { useLocation, useNavigate } from 'react-router-dom';

function Sobre() {
  const navigate = useNavigate();
  const location = useLocation();
  const { personagens } = location.state || {};

  const voltar = () => {
    navigate('/');
  };

  if (!personagens) {
    return (
      <div className="sobre-page">
        <p>Nenhum personagem selecionado.</p>
        <button onClick={voltar}>Voltar</button>
      </div>
    );
  }

  return (
    <div className="sobre-page">
      <h2>Sobre o personagem</h2>

      {personagens.imageUrl && (
        <img src={personagens.imageUrl} alt={personagens.name} />
      )}

      <p><strong>Nome:</strong> {personagens.name}</p>

      <p>
        <strong>Filmes:</strong>{' '}
        {Array.isArray(personagens.films) && personagens.films.length > 0
          ? personagens.films.join(', ')
          : 'Não informado'}
      </p>

      <button onClick={voltar}>Voltar</button>
    </div>
  );
}

export default Sobre;
