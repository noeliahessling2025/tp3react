
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function TareasPage() {
  const [tareas, setTareas] = useState([]);

  useEffect(()=> { 

    setTimeout(() => {
      const tareasSimuladas =[
        { id: 1, titulo: 'Tarea A' },
        { id: 2, titulo: 'Tarea B' },
        { id: 3, titulo: 'Tarea C' },
        { id: 4, titulo: 'Tarea D' },
      ];

    setTareas(tareasSimuladas);
    }, 1000);
  },[]);

  return (
    <div>
        <h1>Lista de Tareas</h1>
        <ul>{/*Lista vacía por ahora*/}</ul>

        {tareas.length === 0 ? (
        <p>Cargando tareas...</p>
      ) : (
        <ul>
          {tareas.map((tarea) => (
            <li key={tarea.id}>
              <Link to={'/tarea/${tarea.id}'}>{tarea.titulo}</Link>
            </li>
          ))}
        </ul>
      )}

        
    </div>
  );
}
