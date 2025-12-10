//  import { PrismaClient } from "@/src/generated/client";

import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient({});

async function main() {
    const demoUserId = "0939a97c-7a04-4b8e-9b8c-91aa321d1c8e"

    // create product

    await prisma.product.createMany({
        data: Array.from({ length: 25}).map((_, i) => ({
            userId: demoUserId,
            name:  `Product ${i + 1}`,
            price: (Math.random() * 90 + 10 ).toFixed(2),
            quantity: Math.floor(Math.random() * 20),
            lowStockAt: 5,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 5)),
        })),
    });
    
}


main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
