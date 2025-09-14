import React from 'react'
import { useParams } from 'react-router-dom'

export default function TareaDetallePage() {
    const { id } = useParams();

  return (
    <div>
        <h1>Detalles de la Tarea ID: {id}</h1>
        
    </div>

  )
}
