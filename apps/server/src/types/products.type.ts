import { EquipmentStatus, ProductCategory } from "@prisma/client"
import { TUploadedFile } from "./uploadedFile.type"

export type TProductsCreate = {
  clientsId?: string,
  equipmentImage?: TUploadedFile[],
  registrationNumber: string,
  equipmentName: string,
  category: ProductCategory,
  status: EquipmentStatus,
  ownerName: string,
  ownerAddress: string,
  ownerNumber: string,
  charteredBy: string,
  charteredPersonPhone: string,
  charteredPersonAddress: string,
  brandName: string,
  model: string,
  dimensions: string,
  manufacturingYear: string,
}

export type TProductsUpdate = Partial<TProductsCreate>;
