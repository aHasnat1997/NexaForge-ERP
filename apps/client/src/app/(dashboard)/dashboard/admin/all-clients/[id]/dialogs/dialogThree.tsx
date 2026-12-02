import { Box, Button, Skeleton, Stack } from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import EditIcon from "@/assets/icons/edit.svg";
import { ResponsiveDialog } from "@/components/responsiveDialog";
import { TClient, TUploadedFile } from "@/types";
import { cloudinaryRemove, cloudinaryUpload } from "@/utils/cloudinaryFn";
import DockUpload from "@/app/(dashboard)/components/ui/DockUpload";
import ViewFile from "@/app/(dashboard)/components/ui/ViewFile";
import { useUpdateClientMutation } from "@/redux/api/endpoints/clientsApi";

export default function DialogThree({
  open,
  setOpen,
  payload,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  payload: TClient;
}) {
  const [files, setFiles] = useState<Partial<TUploadedFile>[]>(
    payload?.documents ?? []
  );
  const [isUploadLoading, setIsUploadLoading] = useState<boolean>(false);

  useEffect(() => {
    setFiles(payload?.documents ?? []);
  }, [payload?.documents]);

  const [updateClientData] = useUpdateClientMutation();

  const buildPayload = (documents: Partial<TUploadedFile>[]) => ({
    documents,
    user: {
      firstName: payload.user.firstName,
      lastName: payload.user.lastName,
      profileImage: payload.user.profileImage,
    },
  });

  const handleImageChange = async (file: File) => {
    setIsUploadLoading(true);
    let uploadedFile: Partial<TUploadedFile> | null = null;

    try {
      uploadedFile = await cloudinaryUpload(file);

      if (!uploadedFile) {
        throw new Error("Failed to upload file");
      }

      const updatedFiles = [...files, uploadedFile];
      setFiles(updatedFiles);

      await updateClientData({
        data: buildPayload(updatedFiles),
        userId: payload?.userId,
      }).unwrap();
    } catch (error) {
      if (uploadedFile?.public_id) {
        setFiles((prev) =>
          prev.filter((item) => item.public_id !== uploadedFile?.public_id)
        );
      }
      console.error(error);
    } finally {
      setIsUploadLoading(false);
    }
  };

  const handleFileRemove = async (public_id: string) => {
    setIsUploadLoading(true);
    const previousFiles = [...files];
    // Determine resource type based on file format
    const file = files.find((f) => f.public_id === public_id);
    let resourceType = "image";

    if (file?.format) {
      const format = file.format.toLowerCase();
      if (format === "pdf") {
        resourceType = "raw";
      } else if (
        ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(format)
      ) {
        resourceType = "image";
      } else if (["mp4", "avi", "mov", "wmv"].includes(format)) {
        resourceType = "video";
      } else {
        // For documents and other files (doc, docx, txt, etc.)
        resourceType = "raw";
      }
    }

    // Ensure public_id includes folder path for deletion
    let fullPublicId = public_id;
    const folderName =
      process.env.NEXT_PUBLIC_MINIO_BUCKET || "nexaforge-uploads";
    if (!fullPublicId.startsWith(folderName + "/")) {
      fullPublicId = `${folderName}/${fullPublicId}`;
    }
    try {
      await cloudinaryRemove(fullPublicId, resourceType);
      const newFiles = files.filter((fileItem) => fileItem.public_id !== public_id);
      setFiles(newFiles);

      await updateClientData({
        data: buildPayload(newFiles),
        userId: payload?.userId,
      }).unwrap();
    } catch (error) {
      setFiles(previousFiles);
      console.error(error);
    } finally {
      setIsUploadLoading(false);
    }
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Stack gap=".5rem" alignItems="center">
          <EditIcon /> Upload Dock
        </Stack>
      </Button>

      <ResponsiveDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Upload Employee Dock"
      >
        <Stack direction="column" gap="1.25rem" alignItems="center">
          <Box width="100%">
            <DockUpload onFileSelect={handleImageChange} />
          </Box>
          {isUploadLoading ? (
            <Box width="50%">
              <Skeleton
                width="100%"
                height="6.3rem"
                variant="rounded"
                animation="wave"
                sx={{ bgcolor: "grey.400" }}
              />
            </Box>
          ) : files.length > 0 ? (
            files?.map((file, i) => (
              <Box key={i} width="50%">
                <ViewFile
                  file={file}
                  handleFileRemove={handleFileRemove}
                  downloadable={false}
                />
              </Box>
            ))
          ) : (
            <></>
          )}
        </Stack>
      </ResponsiveDialog>
    </>
  );
}
