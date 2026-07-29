import { PrismaClient } from "./src/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.product.count();
  console.log("Product count:", count);

  const products = await prisma.product.findMany({
    take: 5,
    select: {
      name: true,
    },
  });

  console.log(products);
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });