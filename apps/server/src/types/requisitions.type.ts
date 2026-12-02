import { RequisitionStatus } from "@prisma/client";
import { TUploadedFile } from "./uploadedFile.type";

export type TRequisitionsCreate = {
  projectId: string,
  title: string,
  description: string,
  amount: number
  documents?: TUploadedFile[]
};

export type TRequisitionsUpdate = {
  status: RequisitionStatus
  declineReason?: string
};
