import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email address' }),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const createProjectSchema = z.object({
  projectName: z.string().min(3, 'Project name must be at least 3 characters'),
  department: z.enum([
    'ADMIN',
    'CIVIL',
    'MARIN',
    'ENGINEERING',
    'SHIPBUILDING_AND_DOCKYARD',
    'SHIPPING',
  ]),
  projectType: z.enum(['CIVIL', 'MARIN', 'ENGINEERING']),
  status: z.enum(['Completed', 'In_Process', 'ON_GOING']),
  startDate: z.string(),
  estimatedEndDate: z.string(),
  street: z.string().min(1),
  city: z.string().min(1),
  state: z.string().min(1),
  zip: z.number(),
});

export const createProductSchema = z.object({
  equipmentName: z.string().min(2),
  category: z.enum(['CIVIL', 'MARIN', 'ENGINEERING']),
  status: z.enum(['WORKING', 'RUNNING', 'STAND_BY', 'BREAK_DOWN']),
  registrationNumber: z.string().min(1),
  ownerName: z.string().min(1),
  ownerAddress: z.string().min(1),
  ownerNumber: z.string().min(1),
  charteredBy: z.string().min(1),
  charteredPersonPhone: z.string().min(1),
  charteredPersonAddress: z.string().min(1),
  brandName: z.string().min(1),
  model: z.string().min(1),
  dimensions: z.string().min(1),
  manufacturingYear: z.string().min(4),
});

export type TLoginInput = z.infer<typeof loginSchema>;
export type TCreateProjectInput = z.infer<typeof createProjectSchema>;
export type TCreateProductInput = z.infer<typeof createProductSchema>;
