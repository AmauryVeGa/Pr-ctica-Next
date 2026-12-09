'use server'

import { createClient } from "../database/server"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

export async function iniciarSesion(email, contraseña) {
    const supabase = await createClient()

    const data = {
        email: email,
        password: contraseña
    }

    const { error } = await supabase.auth.signInWithPassword(data)

    if (error) {
        console.error('Error al iniciar sesión',error.message)
        return { error: error.message}
    }
    revalidatePath('/', 'layaout')
    redirect('/producto')
}

export async function cerrarSesion() {
    const supabase = await createClient()

    const { error } = await supabase.auth.signOut()

    if (error) {
        console.error('Error al cerrar sesión', error.message)
        return { error: error.message }
    }

    revalidatePath('/', 'layout')
    redirect('/login')
}