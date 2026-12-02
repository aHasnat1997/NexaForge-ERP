import 'dotenv/config';
import { defineConfig } from 'prisma/config';

// Prisma 6 configuration for multi-file schema folder
export default defineConfig({
  schema: './prisma/schema',
});
