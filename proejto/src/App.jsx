import {useEffect, useState } from 'react'
import Personagens from './pages/Personagens'
import Sobre from './pages/Sobre'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [personagens, setPersonagens] = useState([])

  return (
    <>
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<Personagens></Personagens>}></Route>
       <Route path='/sobre' element={<Sobre></Sobre>}></Route>
     </Routes>
    </BrowserRouter>    
      
    </>
  )
}

export default App

