import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Super Admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.admin.upsert({
    where: { username: 'superadmin' },
    update: {},
    create: {
      full_name: 'Super Admin',
      username: 'superadmin',
      password: hashedPassword,
      role: 'SUPER_ADMIN',
      is_active: true,
    },
  });

  // Categories
  const categories = ['Elektronika', 'Kiyim-kechak', 'Oziq-ovqat', 'Sport', 'Uy jihozlari'];
  for (const name of categories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name, description: `${name} kategoriyasi` },
    });
  }

  console.log('✅ Seed completed!');
  console.log('📋 Login: superadmin / admin123');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
