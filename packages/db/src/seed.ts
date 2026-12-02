import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.info('🌱 Seeding NexaForge ERP database...');

  const hashedPassword = await bcrypt.hash('password123', 12);

  // 1. Create or ensure Super Admin user
  const superAdmin = await prisma.users.upsert({
    where: { email: 'superadmin@nexaforge.com' },
    update: {},
    create: {
      firstName: 'Super',
      lastName: 'Admin',
      email: 'superadmin@nexaforge.com',
      password: hashedPassword,
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  });

  // 2. Create Admin profile details
  await prisma.admins.upsert({
    where: { userId: superAdmin.id },
    update: {},
    create: {
      userId: superAdmin.id,
      employeeId: 'EMP-001',
      mobile: '+8801700000001',
      userName: 'superadmin',
      dob: new Date('1990-01-01'),
      maritalStatus: 'SINGLE',
      gender: 'MALE',
      employeeType: 'FULL_TIME',
      department: 'ADMIN',
      designation: 'CEO',
      joiningDate: new Date('2020-01-01'),
      officeLocation: 'Dhaka HQ',
      nationality: 'Bangladeshi',
      street: '123 Business Avenue',
      city: 'Dhaka',
      state: 'Dhaka',
      zip: 1215,
    },
  });

  console.info('✅ Database seeded successfully!');
  console.info('📧 Super Admin: superadmin@nexaforge.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
