import logo from './logo.svg';
import './App.css';
import HomePage from './pages/HomePage';
import TareasPage from './pages/TareasPage';
import CrearTareaPage from './pages/CrearTareaPage';
import Navbar from './components/Navbar';
import TareaDetallePage from './pages/TareaDetallePage';

import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />}/>
          <Route path="/tareas" element={<TareasPage />}/>
          <Route path="/crear" element={<CrearTareaPage />}/>
          <Route path="/tarea/:id" element={<TareaDetallePage />}/>
        </Routes>
       </BrowserRouter>
    </div>
  );
}

export default App;
