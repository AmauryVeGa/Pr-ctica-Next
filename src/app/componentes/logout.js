'use client'

import { cerrarSesion } from '../actions/Auth'

export default function BotonLogout() {

    const handleLogout = async () => {
        await cerrarSesion()
    }

    return (
        <button
            onClick={handleLogout}
            className="bg-red-500 text-white p-2 mt-1 rounded-lg hover:bg-red-700"
        >
            Cerrar sesión
        </button>
    )
}
