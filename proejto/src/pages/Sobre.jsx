import {useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Personagens from './Personagens';

function Sobre(){
    const navigate = useNavigate()
    const location = useLocation();
    const {personagens} = location.state || {};

    if (!personagens) return <p>Nenhum personagem selecionado</p>

    if (!personagens.films) return <p>Não encontrado</p>

    const voltar = (sobre) => {
    navigate('/personagens', {state: {sobre}})
  }

    return(
            <div>
                <h2>Sobre o personagem</h2>
                <p>Nome: {personagens.name}</p>
                <p><img src={personagens.imageUrl} alt="" /></p>
                <p>Filme: {personagens.films}</p>
                <button onClick={() => voltar(sobre)}>Voltar</button>
            </div>
   
    )
}

export default Sobre