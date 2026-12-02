import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.info('🌱 Seeding database...');

  const hashedPassword = await bcrypt.hash('password123', 12);

  // Create Super Admin user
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

  // Create Admin profile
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
      street: '123 Business Ave',
      city: 'Dhaka',
      state: 'Dhaka',
      zip: 1215,
    },
  });

  console.info('✅ Database seeded successfully');
  console.info('📧 Super Admin: superadmin@nexaforge.com / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
