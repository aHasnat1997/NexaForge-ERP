import { TUploadedFile } from "./uploadedFile.type";

export type TClientUpdate = {
  mobile: string,
  productList: string[],
  street: string,
  city: string,
  state: string,
  zip: number,
  documents: TUploadedFile[],
  user: {
    firstName: string,
    lastName: string,
    profileImage: TUploadedFile | null
  }
};
