import { z } from 'zod';

export const createPaymentSchema = z.object({
  // TODO: Add validation fields for payments
}).passthrough();

export const updatePaymentSchema = createPaymentSchema.partial();
