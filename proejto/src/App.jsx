import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Personagens from './pages/Personagens';
import Sobre from './pages/Sobre';
import './App.css'; 

function App() {
  return (
    <BrowserRouter>
     <header>
        <h1 style={{ color: 'white', textAlign: 'center', paddingTop: '50px' , fontFamily: "Arial"}}>
          Personagens Disney
        </h1>
      </header>
      <Routes>
        <Route path="/" element={<Personagens />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
