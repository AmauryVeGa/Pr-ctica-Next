'use client'
import { useState } from 'react';
import { iniciarSesion } from '../actions/Auth';
export default function ContactosPage(){
    const [email,setEmail] = useState("")
    const [contraseña,setContraseña] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault();
        const nuevoMensaje = {
        email,
        contraseña
    };
       await iniciarSesion(email,contraseña)
    localStorage.setItem('Mensaje',JSON.stringify(nuevoMensaje));
    console.log('DATOS GUARDADOS EN LOCALSTORAGE:', nuevoMensaje);

    setEmail('');
    setContraseña('');
    }
/*Logica antes del return*/
return(
<section className="h-screen flex items-center justify-center">
    <form onSubmit={handleSubmit} className='space-y-8'>         
        <div className="bg-white/60 p-20">
            <h1 className="text-blue-400 font-bold">Correo:</h1>
            <input className="bg-black mb-4" type="email" value={(email)} onChange={e =>setEmail(e.target.value)} placeholder="example@gmail.com"/>

            <h1 className="text-red-400 font-bold">Contraseña:</h1>
            <input className="bg-black mb-4" type="password" value={(contraseña)} onChange={e =>setContraseña(e.target.value)} placeholder="Password"/>

            <div className="text-center">
            <button type="submit" className="text-green-400 font-bold bg-black p-1 rounded-lg border-1 border-green-400 hover:bg-green-400 hover:text-black">
                Enviar
            </button>
            </div>
        </div>
    </form>      
</section>
)
}