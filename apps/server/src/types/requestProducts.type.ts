import { RequestProductStatus } from "@prisma/client";

export type TRequestProductsCreate = {
  productId: string,
  projectId: string,
  description: string,
  startDate: string,
  endDate: string,
};

export type TRequestProductsUpdate = {
  status: RequestProductStatus
  declineReason?: string
};
