import { Comments } from "@prisma/client";
import { TUploadedFile } from "./uploadedFile.type";

export type TProjectGalleryCreate = {
  projectId: string,
  title: string,
  images: TUploadedFile[]
};

export type TProjectGalleryComment = Comments;
