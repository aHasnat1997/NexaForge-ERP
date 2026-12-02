import { PaymentStatus } from "@prisma/client";
import { TUploadedFile } from "./uploadedFile.type";

export type TPaymentsCreate = {
  projectId: string,
  title: string,
  description: string,
  amount: number,
  documents?: TUploadedFile[]
};

export type TPaymentsUpdate = {
  status: PaymentStatus
  declineReason?: string
};
