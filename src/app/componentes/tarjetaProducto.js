'use client'
import { createClient } from '../database/client';
import Image from "next/image"
export default function TarjetaProducto({producto}){
const supabase = createClient();

const { data } = supabase.storage
    .from('imagenes')
    .getPublicUrl(producto.imagen);
return(
    <section>            
        <h1 className="text-red-400 font-bold">Id:</h1>       
        <h3>{producto.id}</h3>
        <h1 className="text-blue-400 font-bold">Correo:</h1>
        <h3>{producto.email}</h3>
        <h1 className="text-green-400 font-bold">Motivo:</h1>
        <h3>{producto.motivo}</h3>
        <h1 className="text-yellow-400 font-bold">Comentarios:</h1>
        <h3>{producto.comentarios}</h3>
        <h1 className="text-purple-400 font-bold">Imagen:</h1>
        <Image
        src={data.publicUrl}
        width={300}
        height={300}
        alt="Product"/>
    </section>  
)
}