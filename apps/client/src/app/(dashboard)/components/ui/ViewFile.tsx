import { TUploadedFile } from '@/types';
import {
  Box,
  Stack,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
} from '@mui/material';
import {
  Close as CloseIcon,
  Visibility as ViewIcon,
  GetApp as DownloadIcon,
} from '@mui/icons-material';
import { formatFileSize } from '@/utils/formatFileSize';
import React, { useState } from 'react';
import dynamic from 'next/dynamic';

const PdfViewer = dynamic(() => import('./PdfViewer'), { ssr: false });

export default function ViewFile({
  file,
  handleFileRemove,
  downloadable,
}: {
  file: Partial<TUploadedFile>;
  handleFileRemove?: (public_id: string) => void;
  downloadable?: boolean;
}): React.JSX.Element {
  const [pdfViewerOpen, setPdfViewerOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string>('');

  const handleView = () => {
    const targetUrl = file?.secure_url || file?.url;
    if (!targetUrl) {
      alert('No URL found for the file.');
      return;
    }

    if (
      file.resource_type === 'raw' &&
      (file.format?.toLowerCase() === 'pdf' || targetUrl.toLowerCase().endsWith('.pdf'))
    ) {
      setPdfUrl(targetUrl);
      setPdfViewerOpen(true);
    } else {
      window.open(targetUrl, '_blank');
    }
  };

  const handleDownload = () => {
    const targetUrl = file?.secure_url || file?.url;
    if (!targetUrl) return;

    const link = document.createElement('a');
    link.href = targetUrl;
    link.target = '_blank';
    link.download = file.filename || 'document';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Stack
      justifyContent="space-between"
      border="1px solid"
      borderColor="grey.400"
      borderRadius=".5rem"
      padding="1.5rem"
      spacing={1}
    >
      <Box>
        <Typography variant="body2" fontWeight={500}>
          {file?.filename || 'Unnamed File'}
        </Typography>
        <Typography fontSize="0.75rem" color="text.secondary">
          {file?.bytes ? formatFileSize(file.bytes) : '0 Bytes'}
        </Typography>
      </Box>

      <Stack direction="row" justifyContent="flex-end" spacing={1}>
        <IconButton onClick={handleView} size="small" title="View File">
          <ViewIcon fontSize="small" />
        </IconButton>

        {downloadable ? (
          <IconButton onClick={handleDownload} size="small" title="Download File">
            <DownloadIcon fontSize="small" />
          </IconButton>
        ) : handleFileRemove ? (
          <IconButton
            onClick={() => file?.public_id && handleFileRemove(file.public_id)}
            size="small"
            title="Delete File"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        ) : null}
      </Stack>

      <Dialog
        open={pdfViewerOpen}
        onClose={() => setPdfViewerOpen(false)}
        maxWidth="lg"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            height: '90vh',
            maxHeight: '90vh',
          },
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          PDF Viewer - {file?.filename || 'Document'}
        </DialogTitle>
        <DialogContent sx={{ p: 0 }}>
          <PdfViewer
            url={pdfUrl}
            filename={file?.filename || 'document.pdf'}
            onDownload={handleDownload}
            onClose={() => setPdfViewerOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </Stack>
  );
}
