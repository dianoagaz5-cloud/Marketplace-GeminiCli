const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const prisma = new PrismaClient()

async function main() {
  // Clean up
  console.log('Cleaning database...')
  await prisma.favorite.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.product.deleteMany()
  await prisma.service.deleteMany()
  await prisma.digitalProduct.deleteMany()
  await prisma.store.deleteMany()
  await prisma.category.deleteMany()
  await prisma.user.deleteMany()

  // 1. Categories
  const categories = [
    { name: 'Électronique', slug: 'electronique', type: 'PHYSICAL' },
    { name: 'Services IT', slug: 'services-it', type: 'SERVICE' },
    { name: 'Ebooks Business', slug: 'ebooks-business', type: 'DIGITAL' },
    { name: 'Mode', slug: 'mode', type: 'PHYSICAL' },
  ]

  const createdCategories = {}
  for (const cat of categories) {
    createdCategories[cat.slug] = await prisma.category.create({ data: cat })
  }

  // 2. Users
  const hashedPassword = await bcrypt.hash('password123', 10)
  
  const admin = await prisma.user.create({
    data: {
      name: 'Admin Bénin',
      email: 'admin@marketplace.bj',
      password: hashedPassword,
      role: 'ADMIN',
    }
  })

  const vendor = await prisma.user.create({
    data: {
      name: 'Koffi Vendeur',
      email: 'vendor@test.com',
      password: hashedPassword,
      role: 'VENDOR',
    }
  })

  // 3. Store
  const store = await prisma.store.create({
    data: {
      name: 'Koffi Tech & Co',
      description: 'Le meilleur de la tech et des services à Cotonou.',
      userId: vendor.id,
      isValidated: true,
      phone: '+229 01 90 00 00 00',
      address: 'Fidjrossè, Cotonou',
    }
  })

  // 4. Products
  await prisma.product.create({
    data: {
      name: 'Samsung Galaxy S24',
      description: 'Dernier cri de Samsung.',
      price: 650000,
      stock: 5,
      storeId: store.id,
      categoryId: createdCategories['electronique'].id,
      isPublished: true,
    }
  })

  // 5. Services
  await prisma.service.create({
    data: {
      name: 'Développement Web Next.js',
      description: 'Je crée votre site web moderne.',
      basePrice: 150000,
      storeId: store.id,
      categoryId: createdCategories['services-it'].id,
    }
  })

  // 6. Digital Products
  await prisma.digitalProduct.create({
    data: {
      name: 'Guide Entreprendre au Bénin',
      description: 'Tout savoir pour réussir son business local.',
      price: 15000,
      coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c',
      fileUrl: '/dummy.pdf',
      storeId: store.id,
      categoryId: createdCategories['ebooks-business'].id,
    }
  })

  console.log('Seeding finished successfully.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
