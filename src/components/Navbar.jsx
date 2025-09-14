import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{padding:'10px', borderBottom: '1px solid #ccc'}} >
        <ul>
            <li>
                <Link to='/' style={{ textDecoration: 'none', color: 'blue' }}>Inicio</Link>
            </li>
            <li>
                <Link to='/tareas' style={{ textDecoration: 'none', color: 'blue' }}>Ver Tareas</Link>
            </li>
            <li>
                <Link to='/crear' style={{ textDecoration: 'none', color: 'blue' }}>Crear Tarea</Link>
            </li>
            </ul>
    </nav>

  );
}
