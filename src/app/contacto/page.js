'use client'
import { createClient } from '../database/client';
import { useState } from 'react';
export default function ContactosPage(){
    const supabase = createClient();
    const [email,setEmail] = useState("")
    const [motivo,setMotivo] = useState("")
    const [comentarios,setComentarios] = useState("")
    const [imagen,setImagen] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formulario = e.currentTarget;
        try {
            let rutaImagen = null;
            // 1. Subir imagen a Supabase Storage
            if (imagen) {
                const nombreArchivo = `${Date.now()}-${imagen.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
                const { data: archivo, error: errorImagen } =
                    await supabase.storage
                        .from('imagenes')
                        .upload(nombreArchivo, imagen);
                if (errorImagen) {
                    throw errorImagen;
                }
                rutaImagen = archivo.path;
            }
        const nuevoMensaje = {
        email,
        motivo,
        comentarios,
        imagen: rutaImagen
    };
     const { data, error } = await supabase
                .from('Datos')
                .insert([nuevoMensaje])
                .select();

     if (error) {
                // Si falla el registro, eliminar la imagen subida
                if (rutaImagen) {
                    await supabase.storage
                        .from('imagenes')
                        .remove([rutaImagen]);
                }

                throw error;
            }

            console.log('MENSAJE GUARDADO:', data);

            alert('¡Mensaje enviado correctamente!')

             // 3. Limpiar formulario
            setEmail('');
            setMotivo('');
            setComentarios('');
            setImagen(null);
            formulario.reset();

        } catch (error) {
            console.error('ERROR:', error);
            alert('No se pudo enviar el mensaje: ' + error.message);

        }

    /*localStorage.setItem('Mensaje',JSON.stringify(nuevoMensaje));
    console.log('DATOS GUARDADOS EN LOCALSTORAGE:', nuevoMensaje);

    setEmail('');
    setMotivo('');
    setComentarios('');
    setImagen('');*/
    }
/*Logica antes del return*/
return(
<section className="h-screen flex items-center justify-center">
    <form onSubmit={handleSubmit} className='space-y-8'>         
        <div className="bg-white/60 p-20">
            <h1 className="text-cyan-400 font-bold">Correo:</h1>
            <input className="bg-black mb-4" type="email" value={(email)} onChange={e =>setEmail(e.target.value)} placeholder="example@gmail.com"/>

            <h1 className="text-red-400 font-bold">Motivo:</h1>
            <input className="bg-black mb-4" type="text" value={(motivo)} onChange={e =>setMotivo(e.target.value)} placeholder="Motivo"/>

            <h1 className="text-yellow-400 font-bold">Comentarios:</h1>
            <input className="bg-black mb-4" type="text" value={(comentarios)} onChange={e =>setComentarios(e.target.value)} placeholder="Comentarios"/>

            <h1 className="text-purple-400 font-bold">Imagen:</h1>
            <input className="bg-black mb-4" type="file" accept="image/*" onChange={e => setImagen(e.target.files[0] || null)}/>

            <div className="text-center">
            <button type="submit" 
            className="text-green-400 font-bold bg-black p-1 rounded-lg
            border-1 border-green-400 hover:bg-green-400 hover:text-black">
                Enviar
            </button>
            </div>
        </div>
    </form>      
</section>
)
}