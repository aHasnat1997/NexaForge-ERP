import { z } from "zod";

const ApplicationType = z.enum([
  "LEAVE_APPLICATION",
  "RESIGNATION_APPLICATION",
  "TRANSFER_APPLICATION",
  "SALARY_ADVANCE",
  "LOAN_APPLICATION",
  "COMPLAINT_APPLICATION",
  "GRIEVANCE_APPLICATION",
  "EXPENSE_REIMBURSEMENT_APPLICATION",
]);

const applicationSchema = z.object({
  subject: z.string(),
  description: z.string(),
  applicationType: ApplicationType,
  documents: z.array(z.object({})).optional(),
  startDate: z.string(),
  endDate: z.string(),
});

const applicationStatusSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]),
  declineReason: z.string().optional(),
});

export const ApplicationsValidation = {
  applicationSchema,
  applicationStatusSchema,
};
