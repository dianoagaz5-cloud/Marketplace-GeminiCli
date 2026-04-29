'use server'

import prisma from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export async function toggleFavorite(targetId: string, type: 'PRODUCT' | 'SERVICE' | 'DIGITAL') {
  const session = await auth()
  
  if (!session?.user?.id) {
    return { error: "Vous devez être connecté" }
  }

  const userId = session.user.id

  try {
    const whereClause: any = { userId }
    if (type === 'PRODUCT') whereClause.productId = targetId
    if (type === 'SERVICE') whereClause.serviceId = targetId
    if (type === 'DIGITAL') whereClause.digitalProductId = targetId

    const existing = await prisma.favorite.findUnique({
      where: {
        userId_productId: type === 'PRODUCT' ? { userId, productId: targetId } : undefined,
        userId_serviceId: type === 'SERVICE' ? { userId, serviceId: targetId } : undefined,
        userId_digitalProductId: type === 'DIGITAL' ? { userId, digitalProductId: targetId } : undefined,
      } as any
    })

    if (existing) {
      await prisma.favorite.delete({
        where: { id: existing.id }
      })
      revalidatePath('/')
      return { success: true, action: 'removed' }
    } else {
      const data: any = { userId }
      if (type === 'PRODUCT') data.productId = targetId
      if (type === 'SERVICE') data.serviceId = targetId
      if (type === 'DIGITAL') data.digitalProductId = targetId

      await prisma.favorite.create({ data })
      revalidatePath('/')
      return { success: true, action: 'added' }
    }
  } catch (error) {
    console.error("Favorite toggle error:", error)
    return { error: "Une erreur est survenue" }
  }
}

export async function getFavorites() {
  const session = await auth()
  if (!session?.user?.id) return []

  return await prisma.favorite.findMany({
    where: { userId: session.user.id },
    include: {
      product: true,
      service: true,
      digitalProduct: true,
    }
  })
}
