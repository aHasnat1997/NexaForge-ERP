import {
  PrismaClient,
  UserRole,
  MaritalStatus,
  GenderStatus,
  EmployeeType,
  Department,
  Designation,
  ProjectType,
  ProductType,
  ProjectStatus,
  ProductCategory,
  EquipmentStatus,
  PaymentStatus,
  RequisitionStatus,
  RequestProductStatus,
  ApplicationStatus,
  ApplicationType,
} from '@prisma/client';
import {
  S3Client,
  PutObjectCommand,
  HeadBucketCommand,
  CreateBucketCommand,
  PutBucketPolicyCommand,
} from '@aws-sdk/client-s3';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

const MINIO_ENDPOINT = process.env.MINIO_ENDPOINT || 'http://localhost:9000';
const MINIO_PUBLIC_URL = process.env.MINIO_PUBLIC_URL || 'http://localhost:9000';
const MINIO_ACCESS_KEY = process.env.MINIO_ACCESS_KEY || 'nexaforge_admin';
const MINIO_SECRET_KEY = process.env.MINIO_SECRET_KEY || 'nexaforge_minio_secret_2026';
const MINIO_BUCKET = process.env.MINIO_BUCKET || 'nexaforge-uploads';

const s3 = new S3Client({
  endpoint: MINIO_ENDPOINT,
  region: process.env.MINIO_REGION || 'us-east-1',
  credentials: {
    accessKeyId: MINIO_ACCESS_KEY,
    secretAccessKey: MINIO_SECRET_KEY,
  },
  forcePathStyle: true,
});

function buildSvgBanner(title: string, subtitle: string, bg1: string, bg2: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#g)"/>
  <circle cx="680" cy="110" r="140" fill="rgba(255,255,255,0.08)"/>
  <circle cx="140" cy="420" r="110" fill="rgba(255,255,255,0.06)"/>
  <rect x="60" y="60" width="56" height="56" rx="12" fill="rgba(255,255,255,0.18)"/>
  <path d="M74 102 L88 74 L102 102 L96 102 L88 85 L80 102 Z" fill="#ffffff"/>
  <circle cx="88" cy="106" r="4" fill="#F59E0B"/>
  <text x="60" y="275" font-family="Arial, sans-serif" font-size="36" font-weight="700" fill="#ffffff">${title}</text>
  <text x="60" y="325" font-family="Arial, sans-serif" font-size="20" fill="rgba(255,255,255,0.85)">${subtitle}</text>
  <text x="60" y="445" font-family="Arial, sans-serif" font-size="14" letter-spacing="2" fill="rgba(255,255,255,0.65)">NEXAFORGE INFRASTRUCTURE &amp; MARINE ERP</text>
</svg>`;
}

function buildAvatarSvg(initials: string, bg: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <rect width="256" height="256" rx="128" fill="${bg}"/>
  <text x="128" y="148" text-anchor="middle" font-family="Arial, sans-serif" font-size="92" font-weight="700" fill="#ffffff">${initials}</text>
</svg>`;
}

async function seedMinioAsset(
  key: string,
  svgContent: string,
  filename: string
): Promise<Record<string, unknown>> {
  const buffer = Buffer.from(svgContent, 'utf-8');
  const publicUrl = `${MINIO_PUBLIC_URL.replace(/\/$/, '')}/${MINIO_BUCKET}/${key}`;
  try {
    await s3.send(
      new PutObjectCommand({
        Bucket: MINIO_BUCKET,
        Key: key,
        Body: buffer,
        ContentType: 'image/svg+xml',
      })
    );
  } catch {
    // MinIO may not be running in offline test mode; record still stores clean metadata
  }

  return {
    asset_id: crypto.randomUUID(),
    public_id: key,
    version: 1,
    version_id: '1',
    signature: crypto.createHash('md5').update(buffer).digest('hex'),
    width: 800,
    height: 500,
    format: 'svg',
    resource_type: 'image',
    created_at: new Date().toISOString(),
    tags: ['seed'],
    bytes: buffer.length,
    type: 'upload',
    etag: crypto.createHash('md5').update(buffer).digest('hex'),
    placeholder: false,
    url: publicUrl,
    secure_url: publicUrl,
    folder: MINIO_BUCKET,
    access_mode: 'public',
    filename,
    api_key: 'minio',
  };
}

async function ensureBucket() {
  try {
    await s3.send(new HeadBucketCommand({ Bucket: MINIO_BUCKET }));
  } catch {
    try {
      await s3.send(new CreateBucketCommand({ Bucket: MINIO_BUCKET }));
      await s3.send(
        new PutBucketPolicyCommand({
          Bucket: MINIO_BUCKET,
          Policy: JSON.stringify({
            Version: '2012-10-17',
            Statement: [
              {
                Sid: 'PublicReadGetObject',
                Effect: 'Allow',
                Principal: '*',
                Action: ['s3:GetObject'],
                Resource: [`arn:aws:s3:::${MINIO_BUCKET}/*`],
              },
            ],
          }),
        })
      );
      console.info(`🪣 Created public MinIO bucket: ${MINIO_BUCKET}`);
    } catch {
      console.warn('⚠️  MinIO not reachable during seed; skipping bucket creation.');
    }
  }
}

async function main() {
  console.info('🌱 Starting NexaForge ERP database seed...');

  const existingSuperAdmin = await prisma.users.findUnique({
    where: { email: 'superadmin@nexaforge.io' },
  });

  if (existingSuperAdmin) {
    console.info('✅ NexaForge ERP database is already seeded. Skipping duplicate seed.');
    return;
  }

  await ensureBucket();

  const defaultPass = process.env.DEFAULT_PASS || 'NexaForge@123';
  const hashedPassword = await bcrypt.hash(defaultPass, 10);

  // Seed avatars & visual assets into MinIO
  const [
    avElena,
    avMarcus,
    avDaniel,
    avSarah,
    avLiam,
    avPriya,
    avCarlos,
    avJonathan,
    avClaire,
    avRobert,
    imgExcavator,
    imgCrane,
    imgDredger,
    imgDozer,
    imgHauler,
    imgPiling,
    imgTugboat,
    imgTerminal,
    imgBridge,
    imgSeawall,
    imgSafety,
  ] = await Promise.all([
    seedMinioAsset('seed/avatars/elena.svg', buildAvatarSvg('EV', '#0F766E'), 'elena.svg'),
    seedMinioAsset('seed/avatars/marcus.svg', buildAvatarSvg('MS', '#0369A1'), 'marcus.svg'),
    seedMinioAsset('seed/avatars/daniel.svg', buildAvatarSvg('DB', '#1D4ED8'), 'daniel.svg'),
    seedMinioAsset('seed/avatars/sarah.svg', buildAvatarSvg('SC', '#7C3AED'), 'sarah.svg'),
    seedMinioAsset('seed/avatars/liam.svg', buildAvatarSvg('LO', '#B45309'), 'liam.svg'),
    seedMinioAsset('seed/avatars/priya.svg', buildAvatarSvg('PP', '#BE185D'), 'priya.svg'),
    seedMinioAsset('seed/avatars/carlos.svg', buildAvatarSvg('CM', '#047857'), 'carlos.svg'),
    seedMinioAsset('seed/avatars/jonathan.svg', buildAvatarSvg('JH', '#334155'), 'jonathan.svg'),
    seedMinioAsset('seed/avatars/claire.svg', buildAvatarSvg('CB', '#4F46E5'), 'claire.svg'),
    seedMinioAsset('seed/avatars/robert.svg', buildAvatarSvg('RT', '#0E7490'), 'robert.svg'),
    seedMinioAsset(
      'seed/equipment/cat-336d.svg',
      buildSvgBanner('CAT 336D2 Excavator', 'Heavy Civil Earthworks • 36.8 Ton Class', '#0F766E', '#134E4A'),
      'cat-336d.svg'
    ),
    seedMinioAsset(
      'seed/equipment/liebherr-ltm1100.svg',
      buildSvgBanner('Liebherr LTM 1100 Crane', '100-Ton All-Terrain Mobile Lifting', '#1E3A8A', '#0F172A'),
      'liebherr-ltm1100.svg'
    ),
    seedMinioAsset(
      'seed/equipment/damen-csd500.svg',
      buildSvgBanner('Damen CSD 500 Dredger', 'Marine Cutter Suction • 4,000 m³/h', '#0369A1', '#0C4A6E'),
      'damen-csd500.svg'
    ),
    seedMinioAsset(
      'seed/equipment/komatsu-d155ax.svg',
      buildSvgBanner('Komatsu D155AX-8 Dozer', '354 HP Ripping & Site Grading', '#B45309', '#78350F'),
      'komatsu-d155ax.svg'
    ),
    seedMinioAsset(
      'seed/equipment/volvo-a40g.svg',
      buildSvgBanner('Volvo A40G Hauler', '39-Ton Articulated Dump Truck', '#374151', '#111827'),
      'volvo-a40g.svg'
    ),
    seedMinioAsset(
      'seed/equipment/bauer-bg36.svg',
      buildSvgBanner('Bauer BG 36 H Piling Rig', 'Deep Rotary Foundation Drilling', '#047857', '#064E3B'),
      'bauer-bg36.svg'
    ),
    seedMinioAsset(
      'seed/equipment/mv-horizon-tug.svg',
      buildSvgBanner('MV Horizon Assist Tug', 'Marine Offshore Logistics • 45T Bollard', '#1D4ED8', '#1E1B4B'),
      'mv-horizon-tug.svg'
    ),
    seedMinioAsset(
      'seed/gallery/pacific-terminal.svg',
      buildSvgBanner('Pacific Container Terminal', 'Quay Wall Phase 2 Piling Progress', '#0F766E', '#0E7490'),
      'pacific-terminal.svg'
    ),
    seedMinioAsset(
      'seed/gallery/vanguard-viaduct.svg',
      buildSvgBanner('Vanguard River Viaduct', 'Precast Box Girder Span Installation', '#1E40AF', '#0F172A'),
      'vanguard-viaduct.svg'
    ),
    seedMinioAsset(
      'seed/gallery/cascadia-seawall.svg',
      buildSvgBanner('Cascadia Seawall Armour', 'Marine Caisson Placement Inspection', '#0369A1', '#164E63'),
      'cascadia-seawall.svg'
    ),
    seedMinioAsset(
      'seed/media/hse-briefing.svg',
      buildSvgBanner('Q4 Zero-Incident HSE Review', 'ISO 45001 Site Safety Compliance Audit', '#065F46', '#064E3B'),
      'hse-briefing.svg'
    ),
  ]);

  // 1. Create Users & Role Profiles
  const superAdminUser = await prisma.users.create({
    data: {
      firstName: 'Elena',
      lastName: 'Vance',
      email: 'superadmin@nexaforge.io',
      password: hashedPassword,
      role: UserRole.SUPER_ADMIN,
      profileImage: avElena as any,
      isActive: true,
    },
  });

  const superAdminProfile = await prisma.admins.create({
    data: {
      userId: superAdminUser.id,
      employeeId: 'NF-ADM-001',
      mobile: '+1-206-555-0101',
      userName: 'elena.vance',
      dob: new Date('1984-04-12'),
      maritalStatus: MaritalStatus.MARRIED,
      gender: GenderStatus.FEMALE,
      employeeType: EmployeeType.PERMANENT,
      department: Department.ADMIN,
      designation: Designation.CEO,
      joiningDate: new Date('2019-01-15'),
      officeLocation: 'Seattle Waterfront HQ',
      nationality: 'American',
      street: '1420 Harborview Blvd, Suite 900',
      city: 'Seattle',
      state: 'WA',
      zip: 98101,
    },
  });

  const adminUser = await prisma.users.create({
    data: {
      firstName: 'Marcus',
      lastName: 'Sterling',
      email: 'admin@nexaforge.io',
      password: hashedPassword,
      role: UserRole.ADMIN,
      profileImage: avMarcus as any,
      isActive: true,
    },
  });

  const adminProfile = await prisma.admins.create({
    data: {
      userId: adminUser.id,
      employeeId: 'NF-ADM-002',
      mobile: '+1-206-555-0102',
      userName: 'marcus.sterling',
      dob: new Date('1987-09-22'),
      maritalStatus: MaritalStatus.MARRIED,
      gender: GenderStatus.MALE,
      employeeType: EmployeeType.FULL_TIME,
      department: Department.ADMIN,
      designation: Designation.FINANCE_MANAGER,
      joiningDate: new Date('2020-03-01'),
      officeLocation: 'Seattle Waterfront HQ',
      nationality: 'American',
      street: '815 Pinecrest Ave',
      city: 'Seattle',
      state: 'WA',
      zip: 98104,
    },
  });

  const pm1User = await prisma.users.create({
    data: {
      firstName: 'Daniel',
      lastName: 'Brooks',
      email: 'pm@nexaforge.io',
      password: hashedPassword,
      role: UserRole.PROJECT_MANAGER,
      profileImage: avDaniel as any,
      isActive: true,
    },
  });

  const pm1Profile = await prisma.projectManagers.create({
    data: {
      userId: pm1User.id,
      employeeId: 'NF-PM-001',
      mobile: '+1-206-555-0110',
      userName: 'daniel.brooks',
      dob: new Date('1986-06-18'),
      maritalStatus: MaritalStatus.MARRIED,
      gender: GenderStatus.MALE,
      employeeType: EmployeeType.FULL_TIME,
      department: Department.CIVIL,
      designation: Designation.PROJECT_MANAGER,
      joiningDate: new Date('2020-08-10'),
      officeLocation: 'Pacific Northwest Site Office',
      nationality: 'Canadian',
      street: '2200 Elliott Ave W',
      city: 'Seattle',
      state: 'WA',
      zip: 98121,
    },
  });

  const pm2User = await prisma.users.create({
    data: {
      firstName: 'Sarah',
      lastName: 'Chen',
      email: 'sarah.chen@nexaforge.io',
      password: hashedPassword,
      role: UserRole.PROJECT_MANAGER,
      profileImage: avSarah as any,
      isActive: true,
    },
  });

  const pm2Profile = await prisma.projectManagers.create({
    data: {
      userId: pm2User.id,
      employeeId: 'NF-PM-002',
      mobile: '+1-713-555-0114',
      userName: 'sarah.chen',
      dob: new Date('1989-11-03'),
      maritalStatus: MaritalStatus.SINGLE,
      gender: GenderStatus.FEMALE,
      employeeType: EmployeeType.FULL_TIME,
      department: Department.MARIN,
      designation: Designation.PROJECT_MANAGER,
      joiningDate: new Date('2021-02-14'),
      officeLocation: 'Gulf Coast Marine Division',
      nationality: 'American',
      street: '450 Bayport Industrial Rd',
      city: 'Houston',
      state: 'TX',
      zip: 77058,
    },
  });

  const eng1User = await prisma.users.create({
    data: {
      firstName: 'Liam',
      lastName: 'OConnor',
      email: 'engineer@nexaforge.io',
      password: hashedPassword,
      role: UserRole.ENGINEER,
      profileImage: avLiam as any,
      isActive: true,
    },
  });

  const eng1Profile = await prisma.engineers.create({
    data: {
      userId: eng1User.id,
      employeeId: 'NF-ENG-001',
      mobile: '+1-206-555-0121',
      userName: 'liam.oconnor',
      dob: new Date('1991-02-27'),
      maritalStatus: MaritalStatus.SINGLE,
      gender: GenderStatus.MALE,
      employeeType: EmployeeType.FULL_TIME,
      department: Department.CIVIL,
      designation: Designation.CIVIL_ENGINEER,
      joiningDate: new Date('2021-09-01'),
      officeLocation: 'Pacific Northwest Site Office',
      nationality: 'Irish',
      street: '910 Ballard Way NW',
      city: 'Seattle',
      state: 'WA',
      zip: 98107,
    },
  });

  const eng2User = await prisma.users.create({
    data: {
      firstName: 'Priya',
      lastName: 'Patel',
      email: 'priya.patel@nexaforge.io',
      password: hashedPassword,
      role: UserRole.ENGINEER,
      profileImage: avPriya as any,
      isActive: true,
    },
  });

  const eng2Profile = await prisma.engineers.create({
    data: {
      userId: eng2User.id,
      employeeId: 'NF-ENG-002',
      mobile: '+1-713-555-0122',
      userName: 'priya.patel',
      dob: new Date('1992-08-14'),
      maritalStatus: MaritalStatus.MARRIED,
      gender: GenderStatus.FEMALE,
      employeeType: EmployeeType.FULL_TIME,
      department: Department.MARIN,
      designation: Designation.MARINE_ENGINEER,
      joiningDate: new Date('2022-04-18'),
      officeLocation: 'Gulf Coast Marine Division',
      nationality: 'British',
      street: '1120 Clear Lake Blvd',
      city: 'Houston',
      state: 'TX',
      zip: 77062,
    },
  });

  const eng3User = await prisma.users.create({
    data: {
      firstName: 'Carlos',
      lastName: 'Mendez',
      email: 'carlos.mendez@nexaforge.io',
      password: hashedPassword,
      role: UserRole.ENGINEER,
      profileImage: avCarlos as any,
      isActive: true,
    },
  });

  const eng3Profile = await prisma.engineers.create({
    data: {
      userId: eng3User.id,
      employeeId: 'NF-ENG-003',
      mobile: '+1-503-555-0123',
      userName: 'carlos.mendez',
      dob: new Date('1990-12-05'),
      maritalStatus: MaritalStatus.MARRIED,
      gender: GenderStatus.MALE,
      employeeType: EmployeeType.CONTRACTUAL,
      department: Department.ENGINEERING,
      designation: Designation.MECHANICAL_ENGINEER,
      joiningDate: new Date('2023-01-10'),
      officeLocation: 'Portland River Operations',
      nationality: 'Spanish',
      street: '305 NW Flanders St',
      city: 'Portland',
      state: 'OR',
      zip: 97209,
    },
  });

  // 2. Clients
  const client1User = await prisma.users.create({
    data: {
      firstName: 'Jonathan',
      lastName: 'Hayes',
      email: 'contact@pacificport.com',
      password: hashedPassword,
      role: UserRole.CLIENT,
      profileImage: avJonathan as any,
      isActive: true,
    },
  });

  const client1 = await prisma.clients.create({
    data: {
      userId: client1User.id,
      mobile: '+1-206-555-0201',
      street: '2711 Alaskan Way, Pier 69',
      city: 'Seattle',
      state: 'WA',
      zip: 98121,
    },
  });

  const client2User = await prisma.users.create({
    data: {
      firstName: 'Claire',
      lastName: 'Beaumont',
      email: 'procurement@meridianenergy.com',
      password: hashedPassword,
      role: UserRole.CLIENT,
      profileImage: avClaire as any,
      isActive: true,
    },
  });

  const client2 = await prisma.clients.create({
    data: {
      userId: client2User.id,
      mobile: '+1-713-555-0202',
      street: '1001 Louisiana St, Floor 24',
      city: 'Houston',
      state: 'TX',
      zip: 77002,
    },
  });

  const client3User = await prisma.users.create({
    data: {
      firstName: 'Robert',
      lastName: 'Takahashi',
      email: 'infrastructure@vanguardcivil.com',
      password: hashedPassword,
      role: UserRole.CLIENT,
      profileImage: avRobert as any,
      isActive: true,
    },
  });

  const client3 = await prisma.clients.create({
    data: {
      userId: client3User.id,
      mobile: '+1-503-555-0203',
      street: '1120 NW Couch St, Suite 400',
      city: 'Portland',
      state: 'OR',
      zip: 97209,
    },
  });

  // 3. Projects
  const proj1 = await prisma.projects.create({
    data: {
      projectName: 'Pacific Deep-Water Container Terminal',
      department: Department.MARIN,
      clientId: client1.id,
      createdBy: superAdminProfile.id,
      projectManagerId: pm1Profile.id,
      startDate: new Date('2025-03-01'),
      estimatedEndDate: new Date('2027-06-30'),
      projectType: ProjectType.MARIN,
      productType: ProductType.MARIN,
      status: ProjectStatus.ON_GOING,
      street: 'Terminal 5 Marine Access Rd',
      city: 'Seattle',
      state: 'WA',
      zip: 98106,
    },
  });

  const proj2 = await prisma.projects.create({
    data: {
      projectName: 'Meridian Offshore Breakwater & Pier',
      department: Department.SHIPBUILDING_AND_DOCKYARD,
      clientId: client2.id,
      createdBy: superAdminProfile.id,
      projectManagerId: pm2Profile.id,
      startDate: new Date('2025-07-15'),
      estimatedEndDate: new Date('2027-11-30'),
      projectType: ProjectType.MARIN,
      productType: ProductType.MARIN,
      status: ProjectStatus.In_Process,
      street: 'Bayport Ship Channel Berth 4',
      city: 'Houston',
      state: 'TX',
      zip: 77586,
    },
  });

  const proj3 = await prisma.projects.create({
    data: {
      projectName: 'Vanguard River Crossing Viaduct',
      department: Department.CIVIL,
      clientId: client3.id,
      createdBy: adminProfile.id,
      projectManagerId: pm1Profile.id,
      startDate: new Date('2025-09-01'),
      estimatedEndDate: new Date('2028-02-28'),
      projectType: ProjectType.CIVIL,
      productType: ProductType.CIVIL,
      status: ProjectStatus.ON_GOING,
      street: 'North Harbor Bridge Corridor',
      city: 'Portland',
      state: 'OR',
      zip: 97217,
    },
  });

  const proj4 = await prisma.projects.create({
    data: {
      projectName: 'Cascadia Coastal Seawall Reinforcement',
      department: Department.ENGINEERING,
      clientId: client1.id,
      createdBy: adminProfile.id,
      projectManagerId: pm2Profile.id,
      startDate: new Date('2024-05-01'),
      estimatedEndDate: new Date('2026-08-15'),
      projectType: ProjectType.ENGINEERING,
      productType: ProductType.ENGINEERING,
      status: ProjectStatus.In_Process,
      street: 'Alaskan Seawall Sector 3',
      city: 'Seattle',
      state: 'WA',
      zip: 98104,
    },
  });

  const proj5 = await prisma.projects.create({
    data: {
      projectName: 'Columbia Basin Channel Dredging',
      department: Department.SHIPPING,
      clientId: client3.id,
      createdBy: superAdminProfile.id,
      projectManagerId: pm2Profile.id,
      startDate: new Date('2023-10-01'),
      estimatedEndDate: new Date('2025-12-20'),
      projectType: ProjectType.MARIN,
      productType: ProductType.MARIN,
      status: ProjectStatus.Completed,
      street: 'Lower Columbia River Mile 18',
      city: 'Astoria',
      state: 'OR',
      zip: 97103,
    },
  });

  // 4. Equipment / Products
  const eq1 = await prisma.products.create({
    data: {
      createdAdminId: superAdminProfile.id,
      clientsId: client1.id,
      equipmentId: 'NF-EQ-1001',
      equipmentImage: [imgExcavator as any],
      registrationNumber: 'WA-HVY-8821',
      equipmentName: 'CAT 336D2 Hydraulic Excavator',
      category: ProductCategory.CIVIL,
      status: EquipmentStatus.WORKING,
      ownerName: 'NexaForge Fleet Holdings LLC',
      ownerAddress: '1420 Harborview Blvd, Seattle, WA',
      ownerNumber: '+1-206-555-0190',
      charteredBy: 'Pacific Port Authority',
      charteredPersonPhone: '+1-206-555-0201',
      charteredPersonAddress: '2711 Alaskan Way, Seattle, WA',
      brandName: 'Caterpillar',
      model: '336D2 L',
      dimensions: '11.2m x 3.2m x 3.6m (36.8 Ton)',
      manufacturingYear: '2022',
    },
  });

  const eq2 = await prisma.products.create({
    data: {
      createdAdminId: superAdminProfile.id,
      clientsId: client3.id,
      equipmentId: 'NF-EQ-1002',
      equipmentImage: [imgCrane as any],
      registrationNumber: 'OR-CRN-4410',
      equipmentName: 'Liebherr LTM 1100-5.3 Mobile Crane',
      category: ProductCategory.ENGINEERING,
      status: EquipmentStatus.RUNNING,
      ownerName: 'NexaForge Fleet Holdings LLC',
      ownerAddress: '1420 Harborview Blvd, Seattle, WA',
      ownerNumber: '+1-206-555-0190',
      charteredBy: 'Vanguard Civil Transit',
      charteredPersonPhone: '+1-503-555-0203',
      charteredPersonAddress: '1120 NW Couch St, Portland, OR',
      brandName: 'Liebherr',
      model: 'LTM 1100-5.3',
      dimensions: '13.4m x 2.75m x 4.0m (100T Cap)',
      manufacturingYear: '2023',
    },
  });

  const eq3 = await prisma.products.create({
    data: {
      createdAdminId: adminProfile.id,
      clientsId: client2.id,
      equipmentId: 'NF-EQ-1003',
      equipmentImage: [imgDredger as any],
      registrationNumber: 'TX-MRN-9055',
      equipmentName: 'Damen CSD 500 Cutter Suction Dredger',
      category: ProductCategory.MARIN,
      status: EquipmentStatus.WORKING,
      ownerName: 'NexaForge Marine Assets Inc.',
      ownerAddress: '450 Bayport Industrial Rd, Houston, TX',
      ownerNumber: '+1-713-555-0195',
      charteredBy: 'Meridian Coastal Energy',
      charteredPersonPhone: '+1-713-555-0202',
      charteredPersonAddress: '1001 Louisiana St, Houston, TX',
      brandName: 'Damen',
      model: 'CSD 500',
      dimensions: '38.5m x 8.0m x 2.6m (4000 m3/h)',
      manufacturingYear: '2021',
    },
  });

  const eq4 = await prisma.products.create({
    data: {
      createdAdminId: adminProfile.id,
      clientsId: client3.id,
      equipmentId: 'NF-EQ-1004',
      equipmentImage: [imgDozer as any],
      registrationNumber: 'OR-DZ-3302',
      equipmentName: 'Komatsu D155AX-8 Crawler Dozer',
      category: ProductCategory.CIVIL,
      status: EquipmentStatus.STAND_BY,
      ownerName: 'NexaForge Fleet Holdings LLC',
      ownerAddress: '1420 Harborview Blvd, Seattle, WA',
      ownerNumber: '+1-206-555-0190',
      charteredBy: 'Internal Fleet Pool',
      charteredPersonPhone: '+1-206-555-0102',
      charteredPersonAddress: '1420 Harborview Blvd, Seattle, WA',
      brandName: 'Komatsu',
      model: 'D155AX-8',
      dimensions: '8.2m x 4.1m x 3.4m (354 HP)',
      manufacturingYear: '2022',
    },
  });

  const eq5 = await prisma.products.create({
    data: {
      createdAdminId: superAdminProfile.id,
      clientsId: client1.id,
      equipmentId: 'NF-EQ-1005',
      equipmentImage: [imgHauler as any],
      registrationNumber: 'WA-ADT-7741',
      equipmentName: 'Volvo A40G Articulated Hauler',
      category: ProductCategory.CIVIL,
      status: EquipmentStatus.RUNNING,
      ownerName: 'NexaForge Fleet Holdings LLC',
      ownerAddress: '1420 Harborview Blvd, Seattle, WA',
      ownerNumber: '+1-206-555-0190',
      charteredBy: 'Pacific Port Authority',
      charteredPersonPhone: '+1-206-555-0201',
      charteredPersonAddress: '2711 Alaskan Way, Seattle, WA',
      brandName: 'Volvo CE',
      model: 'A40G',
      dimensions: '11.3m x 3.4m x 3.7m (39T Payload)',
      manufacturingYear: '2024',
    },
  });

  const eq6 = await prisma.products.create({
    data: {
      createdAdminId: superAdminProfile.id,
      clientsId: client1.id,
      equipmentId: 'NF-EQ-1006',
      equipmentImage: [imgPiling as any],
      registrationNumber: 'WA-PIL-6102',
      equipmentName: 'Bauer BG 36 H Rotary Piling Rig',
      category: ProductCategory.ENGINEERING,
      status: EquipmentStatus.WORKING,
      ownerName: 'NexaForge Fleet Holdings LLC',
      ownerAddress: '1420 Harborview Blvd, Seattle, WA',
      ownerNumber: '+1-206-555-0190',
      charteredBy: 'Pacific Port Authority',
      charteredPersonPhone: '+1-206-555-0201',
      charteredPersonAddress: '2711 Alaskan Way, Seattle, WA',
      brandName: 'Bauer Maschinen',
      model: 'BG 36 H',
      dimensions: '27.6m Mast • 367 kNm Torque',
      manufacturingYear: '2023',
    },
  });

  const eq7 = await prisma.products.create({
    data: {
      createdAdminId: adminProfile.id,
      clientsId: client2.id,
      equipmentId: 'NF-EQ-1007',
      equipmentImage: [imgTugboat as any],
      registrationNumber: 'IMO-9942180',
      equipmentName: 'MV Horizon Offshore Assist Tug',
      category: ProductCategory.MARIN,
      status: EquipmentStatus.BREAK_DOWN,
      ownerName: 'NexaForge Marine Assets Inc.',
      ownerAddress: '450 Bayport Industrial Rd, Houston, TX',
      ownerNumber: '+1-713-555-0195',
      charteredBy: 'Meridian Coastal Energy',
      charteredPersonPhone: '+1-713-555-0202',
      charteredPersonAddress: '1001 Louisiana St, Houston, TX',
      brandName: 'Sanmar',
      model: 'RAmparts 2400SX',
      dimensions: '24.4m x 11.2m • 45T Bollard Pull',
      manufacturingYear: '2020',
    },
  });

  // 5. Assign Equipment & Engineers to Projects
  await prisma.productsProjects.createMany({
    data: [
      { productId: eq1.id, projectId: proj1.id },
      { productId: eq5.id, projectId: proj1.id },
      { productId: eq6.id, projectId: proj1.id },
      { productId: eq3.id, projectId: proj2.id },
      { productId: eq7.id, projectId: proj2.id },
      { productId: eq2.id, projectId: proj3.id },
      { productId: eq4.id, projectId: proj3.id },
      { productId: eq6.id, projectId: proj4.id },
    ],
  });

  await prisma.projectsEngineers.createMany({
    data: [
      { engineerId: eng1Profile.id, projectId: proj1.id },
      { engineerId: eng1Profile.id, projectId: proj3.id },
      { engineerId: eng2Profile.id, projectId: proj2.id },
      { engineerId: eng2Profile.id, projectId: proj4.id },
      { engineerId: eng3Profile.id, projectId: proj1.id },
      { engineerId: eng3Profile.id, projectId: proj3.id },
    ],
  });

  // 6. Equipment Crews
  await prisma.crews.createMany({
    data: [
      {
        fullName: 'David Miller',
        phone: '+1-206-555-0301',
        nid: 'US-OP-774102',
        productId: eq1.id,
        isActive: true,
      },
      {
        fullName: 'Tomasz Kowalski',
        phone: '+1-503-555-0302',
        nid: 'EU-OP-882914',
        productId: eq2.id,
        isActive: true,
      },
      {
        fullName: 'Kenji Sato',
        phone: '+1-713-555-0303',
        nid: 'JP-MR-553201',
        productId: eq3.id,
        isActive: true,
      },
      {
        fullName: 'Mateo Silva',
        phone: '+1-206-555-0304',
        nid: 'US-OP-661942',
        productId: eq5.id,
        isActive: true,
      },
      {
        fullName: 'Noah Lindqvist',
        phone: '+1-206-555-0305',
        nid: 'SE-OP-449081',
        productId: eq6.id,
        isActive: true,
      },
      {
        fullName: 'Rafael Morales',
        phone: '+1-713-555-0306',
        nid: 'MX-MR-319274',
        productId: eq7.id,
        isActive: true,
      },
    ],
  });

  // 7. Payments (actionByAdminId references Admins.userId!)
  await prisma.payments.createMany({
    data: [
      {
        projectId: proj1.id,
        requestEmployeeId: pm1User.id,
        actionByAdminId: superAdminUser.id,
        title: 'Marine Grade C50 Concrete Batch #14',
        description: 'Settlement for 420 cubic meters of sulfate-resistant concrete delivered to Terminal 5 quay piling.',
        amount: 68400,
        status: PaymentStatus.APPROVED,
      },
      {
        projectId: proj2.id,
        requestEmployeeId: pm2User.id,
        title: 'Dredger Cutter Head Tooth Replacement & Fuel',
        description: 'Marine diesel bunkering (18,000L) and tungsten-carbide pick set for Damen CSD 500.',
        amount: 34250,
        status: PaymentStatus.PENDING,
      },
      {
        projectId: proj3.id,
        requestEmployeeId: eng1User.id,
        title: 'Geotechnical Core Lab Analysis — Pier 6',
        description: 'Third-party triaxial shear and permeability testing for river viaduct foundation piers.',
        amount: 12800,
        status: PaymentStatus.PENDING,
      },
      {
        projectId: proj4.id,
        requestEmployeeId: eng2User.id,
        actionByAdminId: adminUser.id,
        title: 'Cathodic Protection Anode Supply',
        description: 'Sacrificial zinc-aluminum anodes installed along Cascadia seawall steel sheet piles.',
        amount: 24600,
        status: PaymentStatus.APPROVED,
      },
      {
        projectId: proj3.id,
        requestEmployeeId: eng3User.id,
        actionByAdminId: adminUser.id,
        title: 'Unscheduled Auxiliary Generator Rental',
        description: 'Emergency weekend rental invoice missing vendor purchase order reference.',
        amount: 9500,
        status: PaymentStatus.REJECTED,
        declineReason: 'Please attach signed vendor PO and site supervisor sign-off before resubmitting.',
      },
    ],
  });

  // 8. Requisitions
  await prisma.requisitions.createMany({
    data: [
      {
        projectId: proj1.id,
        requestEmployeeId: pm1User.id,
        actionByAdminId: superAdminUser.id,
        title: 'Epoxy-Coated Rebar Grade 60 (45 Tons)',
        description: 'Reinforcement steel required for Berth 2 pile cap pouring scheduled next Monday.',
        amount: 54900,
        status: RequisitionStatus.APPROVED,
      },
      {
        projectId: proj2.id,
        requestEmployeeId: pm2User.id,
        title: 'Hydraulic High-Pressure Hose & Seal Kit',
        description: 'Replacement spare assemblies for MV Horizon winch and CSD 500 swing cylinders.',
        amount: 8750,
        status: RequisitionStatus.PENDING,
      },
      {
        projectId: proj3.id,
        requestEmployeeId: eng1User.id,
        title: 'Trimble R12i GNSS Surveying Rover Kit',
        description: 'Precision RTK elevation monitoring equipment for box-girder alignment.',
        amount: 18400,
        status: RequisitionStatus.PENDING,
      },
      {
        projectId: proj4.id,
        requestEmployeeId: eng2User.id,
        actionByAdminId: adminUser.id,
        title: 'Offshore Safety PPE & Life Vest Batch',
        description: '25 ISO-certified auto-inflating lifejackets, hard hats, and marine harness sets.',
        amount: 6200,
        status: RequisitionStatus.APPROVED,
      },
    ],
  });

  // 9. Equipment Requests (RequestProducts)
  await prisma.requestProducts.createMany({
    data: [
      {
        productId: eq4.id,
        projectId: proj1.id,
        requestEmployeeId: pm1User.id,
        description: 'Need Komatsu D155AX-8 dozer mobilized to Terminal 5 yard for aggregate sub-base leveling.',
        startDate: new Date(Date.now() + 3 * 86400000),
        endDate: new Date(Date.now() + 28 * 86400000),
        status: RequestProductStatus.PENDING,
      },
      {
        productId: eq2.id,
        projectId: proj4.id,
        requestEmployeeId: pm2User.id,
        actionByAdminId: superAdminUser.id,
        description: 'Requesting 100T mobile crane for 5-day precast seawall caisson lift window.',
        startDate: new Date(Date.now() + 10 * 86400000),
        endDate: new Date(Date.now() + 15 * 86400000),
        status: RequestProductStatus.APPROVED,
      },
    ],
  });

  // 10. HR Applications
  await prisma.applications.createMany({
    data: [
      {
        applicationEmployeeId: eng1User.id,
        subject: 'Annual Leave — Family Travel',
        description: 'Requesting 5 days annual leave following completion of Pier 6 concrete pour milestone. Site handover arranged with Carlos Mendez.',
        applicationType: ApplicationType.LEAVE_APPLICATION,
        startDate: new Date(Date.now() + 14 * 86400000),
        endDate: new Date(Date.now() + 19 * 86400000),
        status: ApplicationStatus.PENDING,
      },
      {
        applicationEmployeeId: pm1User.id,
        actionByAdminId: superAdminUser.id,
        subject: 'Site Inspection Travel Reimbursement',
        description: 'Reimbursement for Portland-Seattle bridge engineering review flights and lodging.',
        applicationType: ApplicationType.EXPENSE_REIMBURSEMENT_APPLICATION,
        startDate: new Date(Date.now() - 10 * 86400000),
        endDate: new Date(Date.now() - 7 * 86400000),
        status: ApplicationStatus.APPROVED,
      },
      {
        applicationEmployeeId: eng2User.id,
        subject: 'Marine Structural Certification Allowance',
        description: 'Advance request for offshore structural diving inspection recertification course.',
        applicationType: ApplicationType.SALARY_ADVANCE,
        startDate: new Date(Date.now() + 5 * 86400000),
        endDate: new Date(Date.now() + 8 * 86400000),
        status: ApplicationStatus.PENDING,
      },
    ],
  });

  // 11. Admin Schedules (adminId references Admins.id!)
  const today = new Date();
  const tomorrow = new Date(today.getTime() + 86400000);
  await prisma.adminSchedule.createMany({
    data: [
      {
        adminId: superAdminProfile.id,
        title: 'Pacific Port Authority Review',
        note: 'Quarterly milestone sign-off with Jonathan Hayes',
        startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 30),
        endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 30),
      },
      {
        adminId: superAdminProfile.id,
        title: 'Fleet Maintenance & Utilization Sync',
        note: 'Review MV Horizon tugboat repair timeline and Bauer rig deployment',
        startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 13, 0),
        endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 0),
      },
      {
        adminId: superAdminProfile.id,
        title: 'Q4 Capital Budget & Payment Approvals',
        note: 'Audit pending project requisitions with Marcus Sterling',
        startDate: new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 10, 0),
        endDate: new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 11, 30),
      },
      {
        adminId: adminProfile.id,
        title: 'Vendor Procurement Audit',
        note: 'Finalize marine concrete supplier contract rates',
        startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 0),
        endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12, 0),
      },
    ],
  });

  // 12. Project Gallery, Media Library & Comments
  const gallery1 = await prisma.projectGallery.create({
    data: {
      projectId: proj1.id,
      uploaderId: pm1User.id,
      title: 'Terminal 5 Quay Wall Piling — Phase 2',
      images: [imgTerminal as any, imgPiling as any],
    },
  });

  const gallery2 = await prisma.projectGallery.create({
    data: {
      projectId: proj3.id,
      uploaderId: eng1User.id,
      title: 'River Viaduct Span 4 Box-Girder Lift',
      images: [imgBridge as any, imgCrane as any],
    },
  });

  await prisma.projectGallery.create({
    data: {
      projectId: proj4.id,
      uploaderId: eng2User.id,
      title: 'Cascadia Seawall Armour Inspection',
      images: [imgSeawall as any],
    },
  });

  const media1 = await prisma.medias.create({
    data: {
      uploaderId: superAdminUser.id,
      title: 'Q4 Zero-Incident HSE Safety Standards',
      description: 'Updated ISO 45001 marine and heavy-lifting site safety checklist mandatory for all active project sites.',
      image: imgSafety as any,
      keyword: 'safety,hse,compliance',
    },
  });

  const media2 = await prisma.medias.create({
    data: {
      uploaderId: pm1User.id,
      title: 'Pacific Container Terminal Progress Brief',
      description: '68% of driven tubular steel piles completed ahead of winter tidal window.',
      image: imgTerminal as any,
      keyword: 'marine,terminal,piling',
    },
  });

  await prisma.comments.createMany({
    data: [
      {
        projectGalleryId: gallery1.id,
        commenterId: superAdminUser.id,
        comment: 'Excellent alignment on piles 42 through 58 — keep up the safety discipline.',
      },
      {
        projectGalleryId: gallery2.id,
        commenterId: pm1User.id,
        comment: 'Crane lift telemetry verified within 2mm tolerance. Ready for tensioning.',
      },
      {
        mediaId: media1.id,
        commenterId: pm2User.id,
        comment: 'Briefed the entire Houston marine crew this morning. All checklists signed.',
      },
      {
        mediaId: media2.id,
        commenterId: eng1User.id,
        comment: 'Batch #14 concrete strength tests exceeded 55 MPa at 28 days.',
      },
    ],
  });

  // 13. Daily Reports
  await prisma.dailyReports.createMany({
    data: [
      {
        projectId: proj1.id,
        workDescription: 'Completed 6 driven steel piles (P-53 to P-58) along Berth 2 quay wall using Bauer BG 36 H.',
        workingTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 0),
        overTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 2, 0),
        specialNote: 'Low tide window utilized effectively; zero HSE incidents.',
      },
      {
        projectId: proj2.id,
        workDescription: 'Dredged 3,400 m3 of silt along Approach Channel Section B with Damen CSD 500.',
        workingTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0),
        overTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 1, 0),
        specialNote: 'MV Horizon tugboat scheduled for auxiliary pump overhaul tomorrow.',
      },
      {
        projectId: proj3.id,
        workDescription: 'Placed precast box-girder segments S4-07 and S4-08 with Liebherr LTM 1100 crane.',
        workingTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 30),
        overTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0),
        specialNote: 'Wind speed stayed under 12 knots throughout the lift.',
      },
    ],
  });

  console.info('✅ NexaForge ERP database seeded successfully with realistic data!');
  console.info('─────────────────────────────────────────────────────────────────');
  console.info('🔐 Demo Accounts (Password for all: NexaForge@123)');
  console.info('   • Super Admin     : superadmin@nexaforge.io');
  console.info('   • Admin           : admin@nexaforge.io');
  console.info('   • Project Manager : pm@nexaforge.io');
  console.info('   • Engineer        : engineer@nexaforge.io');
  console.info('─────────────────────────────────────────────────────────────────');
}

main()
  .catch((e) => {
    console.error('❌ Database seed failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
