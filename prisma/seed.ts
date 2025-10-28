import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@biblioteca.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@biblioteca.com',
      password: adminPassword,
      role: UserRole.ADMIN,
    },
  });

  console.log({ adminUser });

  const book1 = await prisma.book.upsert({
    where: { id: 1 },
    update: {},
    create: {
      title: 'O Senhor dos Anéis',
      author: 'J.R.R. Tolkien',
      category: 'Fantasia',
    },
  });

  const book2 = await prisma.book.upsert({
    where: { id: 2 },
    update: {},
    create: {
      title: '1984',
      author: 'George Orwell',
      category: 'Distopia',
    },
  });

  console.log({ book1, book2 });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
