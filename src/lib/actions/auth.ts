'use server'

import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { Role } from "@prisma/client"

export async function registerUser(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const role = formData.get('role') as Role || Role.CLIENT

  if (!email || !password || !name) {
    return { error: "Tous les champs sont obligatoires" }
  }

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return { error: "Cet email est déjà utilisé" }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      }
    })

    return { success: true, user: { id: user.id, email: user.email, role: user.role } }
  } catch (error) {
    console.error("Registration error:", error)
    return { error: "Une erreur est survenue lors de l'inscription" }
  }
}
