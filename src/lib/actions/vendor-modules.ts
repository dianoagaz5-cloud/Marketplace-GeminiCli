'use server'

import prisma from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export async function createService(formData: FormData) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Non autorisé" }

  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const basePrice = parseFloat(formData.get('basePrice') as string)
  const isNegotiable = formData.get('isNegotiable') === 'on'
  const categoryId = formData.get('categoryId') as string

  try {
    const store = await prisma.store.findUnique({ where: { userId: session.user.id } })
    if (!store) return { error: "Boutique non trouvée" }

    await prisma.service.create({
      data: {
        name,
        description,
        basePrice,
        isNegotiable,
        categoryId,
        storeId: store.id,
      }
    })

    revalidatePath('/dashboard/vendeur/services')
    return { success: true }
  } catch (e) {
    return { error: "Erreur lors de la création du service" }
  }
}

export async function createDigitalProduct(formData: FormData) {
  const session = await auth()
  if (!session?.user?.id) return { error: "Non autorisé" }

  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const categoryId = formData.get('categoryId') as string

  try {
    const store = await prisma.store.findUnique({ where: { userId: session.user.id } })
    if (!store) return { error: "Boutique non trouvée" }

    await prisma.digitalProduct.create({
      data: {
        name,
        description,
        price,
        categoryId,
        storeId: store.id,
        fileUrl: "/test.pdf", // Dummy
        coverImage: "/cover.jpg", // Dummy
      }
    })

    revalidatePath('/dashboard/vendeur/ebooks')
    return { success: true }
  } catch (e) {
    return { error: "Erreur lors de la création de l'ebook" }
  }
}
