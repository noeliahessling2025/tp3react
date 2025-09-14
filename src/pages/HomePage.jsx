import React from 'react'
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div>
    <h1>Bienvenido a la Aplicación de Tareas</h1>
    <p>Ésta es la página principal de nuestra aplicación.</p>
    <p>
    <Link to='/tareas'>Ir a la Lista de Tareas</Link>
    </p>   
    </div>
  );
}
