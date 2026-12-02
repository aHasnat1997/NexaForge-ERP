import { ApplicationStatus, ApplicationType } from "@prisma/client";
import { TUploadedFile } from "./uploadedFile.type";

export type TApplicationsCreate = {
  subject: string,
  description: string,
  applicationType: ApplicationType,
  documents?: TUploadedFile[],
  startDate: string,
  endDate: string,
};

export type TApplicationsUpdate = {
  status: ApplicationStatus
  declineReason?: string
};
