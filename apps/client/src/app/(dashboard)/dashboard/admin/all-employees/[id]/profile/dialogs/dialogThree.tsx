import { Box, Button, Skeleton, Stack } from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import EditIcon from "@/assets/icons/edit.svg";
import { ResponsiveDialog } from "@/components/responsiveDialog";
import { TEmployeeData, TUploadedFile } from "@/types";
import { cloudinaryRemove, cloudinaryUpload } from "@/utils/cloudinaryFn";
import DockUpload from "@/app/(dashboard)/components/ui/DockUpload";
import ViewFile from "@/app/(dashboard)/components/ui/ViewFile";
import {
  useUpdateAdminMutation,
  useUpdateEngineerMutation,
  useUpdateProjectManagerMutation,
} from "@/redux/api/endpoints/employeesApi";

export default function DialogThree({
  open,
  setOpen,
  payload,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  payload: TEmployeeData;
}) {
  const [files, setFiles] = useState<Partial<TUploadedFile>[]>(
    payload?.employeeInfo?.documents ?? []
  );
  const [isUploadLoading, setIsUploadLoading] = useState<boolean>(false);

  useEffect(() => {
    setFiles(payload?.employeeInfo?.documents ?? []);
  }, [payload?.employeeInfo?.documents]);

  const [uploadedAdmin] = useUpdateAdminMutation();
  const [uploadedEngineer] = useUpdateEngineerMutation();
  const [uploadedProjectManager] = useUpdateProjectManagerMutation();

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

      const documentPayload = {
        documents: updatedFiles,
        user: {
          firstName: payload.firstName,
          lastName: payload.lastName,
        },
      };

      if (payload.role === "ADMIN" || payload.role === "SUPER_ADMIN") {
        await uploadedAdmin({
          data: documentPayload,
          userId: payload?.id,
        }).unwrap();
      } else if (payload.role === "ENGINEER") {
        await uploadedEngineer({
          data: documentPayload,
          userId: payload?.id,
        }).unwrap();
      } else if (payload.role === "PROJECT_MANAGER") {
        await uploadedProjectManager({
          data: documentPayload,
          userId: payload?.id,
        }).unwrap();
      }
    } catch (error) {
      if (uploadedFile?.public_id) {
        setFiles((prevFiles) =>
          prevFiles.filter((fileItem) => fileItem.public_id !== uploadedFile?.public_id)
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
      if (file.format === "pdf") {
        resourceType = "raw";
      } else if (
        ["jpg", "jpeg", "png", "gif", "webp"].includes(
          file.format.toLowerCase()
        )
      ) {
        resourceType = "image";
      } else {
        resourceType = "raw";
      }
    }

    try {
      await cloudinaryRemove(public_id, resourceType);
      const newFiles = files.filter((fileItem) => fileItem.public_id !== public_id);
      setFiles(newFiles);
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
          <Box width="60%">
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
