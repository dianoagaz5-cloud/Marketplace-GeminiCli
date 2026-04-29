'use server'

import prisma from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export async function createProduct(formData: FormData) {
  const session = await auth()
  
  if (!session?.user?.id) {
    return { error: "Vous devez être connecté" }
  }

  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const stock = parseInt(formData.get('stock') as string)
  const categoryId = formData.get('categoryId') as string

  if (!name || !description || isNaN(price) || !categoryId) {
    return { error: "Veuillez remplir les champs obligatoires" }
  }

  try {
    const store = await prisma.store.findUnique({
      where: { userId: session.user.id }
    })

    if (!store) {
      return { error: "Boutique non trouvée" }
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        stock: stock || 0,
        categoryId,
        storeId: store.id,
        images: [], // Placeholder for now
      }
    })

    revalidatePath('/dashboard/vendeur/produits')
    return { success: true, product }
  } catch (error) {
    console.error("Product creation error:", error)
    return { error: "Une erreur est survenue lors de l'ajout du produit" }
  }
}

export async function getCategories() {
  return await prisma.category.findMany()
}

export async function getProductsByStoreId(storeId: string) {
  return await prisma.product.findMany({
    where: { storeId },
    include: { category: true },
    orderBy: { createdAt: 'desc' }
  })
}
