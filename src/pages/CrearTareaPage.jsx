import React from 'react'
import { useForm } from 'react-hook-form'

export default function CrearTareaPage() {
  const {register, handleSubmit, formState: {errors}} = useForm();
  const onSubmit = (data) => {
    console.log(data);
  };
  
return (
    <form onSubmit={handleSubmit(onSubmit)}>
    <div>
    <label>Título de la tarea:</label>
    <input type='text' id='tituloTarea' name='tituloTarea'
      
      {...register('titulo',{
        required: true,
        minLength: {value:4, message: 'Mínimo 4 caracteres'}

      })}
    />
    {errors.titulo && (
    <p style={{color: 'red' }}>
    {errors.titulo.message || 'Este campo es obligatorio.'}
    </p>
    )}

    </div>


    <button type='submit'>Crear tarea</button>


    </form>  
  )
}
