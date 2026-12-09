import TarjetaProducto from "../componentes/tarjetaProducto"
import BotonLogout from '../componentes/logout'
import { createClient } from "../database/server";

async function getContacto() {
const supabase = await createClient()

const { data: contacto, error } = await supabase
.from('Datos')
.select('id, email, motivo, comentarios, imagen');

if(error) {
    console.error('Error al obtener productos:', error.message);
    return[];
}
return contacto
}
export default async function ProductoPage(){
/*Logica antes del return*/
const info = await getContacto();
return(   
<section>    
    {info.map((pr)=>
        <TarjetaProducto key={pr.id+1} producto={pr}/>       
    )}
    <BotonLogout />
</section>
)
}