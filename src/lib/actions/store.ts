'use server'

import prisma from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export async function createStore(formData: FormData) {
  const session = await auth()
  
  if (!session?.user?.id) {
    return { error: "Vous devez être connecté" }
  }

  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const phone = formData.get('phone') as string
  const address = formData.get('address') as string

  if (!name || !description || !phone) {
    return { error: "Veuillez remplir les champs obligatoires" }
  }

  try {
    const store = await prisma.store.create({
      data: {
        name,
        description,
        phone,
        address,
        userId: session.user.id,
      }
    })

    revalidatePath('/')
    return { success: true, store }
  } catch (error) {
    console.error("Store creation error:", error)
    return { error: "Une erreur est survenue lors de la création de la boutique" }
  }
}

export async function getStoreByUserId(userId: string) {
  return await prisma.store.findUnique({
    where: { userId }
  })
}
