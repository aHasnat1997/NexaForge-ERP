import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import {
  Box,
  CircularProgress,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import {
  PictureAsPdf as PdfIcon,
  GetApp as DownloadIcon,
} from "@mui/icons-material";

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

interface PdfViewerProps {
  url: string;
  filename?: string;
  onDownload?: () => void;
  onClose?: () => void;
}

const PdfViewer: React.FC<PdfViewerProps> = ({
  url,
  filename = "document.pdf",
  onDownload,
  onClose,
}) => {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
    setError(null);
  };

  const onDocumentLoadError = (error: Error) => {
    console.error("PDF load error:", error);
    setError("Failed to load PDF. Please try downloading instead.");
    setLoading(false);
  };

  const nextPage = () => {
    if (pageNumber < (numPages || 1)) {
      setPageNumber(pageNumber + 1);
    }
  };

  const prevPage = () => {
    if (pageNumber > 1) {
      setPageNumber(pageNumber - 1);
    }
  };

  if (error) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        p={4}
        minHeight={400}
      >
        <PdfIcon sx={{ fontSize: 64, color: "error.main", mb: 2 }} />
        <Typography variant="h6" color="error" gutterBottom>
          PDF Viewer Error
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          textAlign="center"
          mb={2}
        >
          {error}
        </Typography>
        <Stack direction="row" spacing={2}>
          {onDownload && (
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={onDownload}
            >
              Download PDF
            </Button>
          )}
          {onClose && (
            <Button variant="outlined" onClick={onClose}>
              Close
            </Button>
          )}
        </Stack>
      </Box>
    );
  }

  return (
    <Box sx={{ width: "100%", maxHeight: "80vh", overflow: "auto" }}>
      {/* PDF Controls */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 2,
          borderBottom: 1,
          borderColor: "divider",
          backgroundColor: "background.paper",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          {filename}
        </Typography>

        <Stack direction="row" spacing={1} alignItems="center">
          <Button size="small" onClick={prevPage} disabled={pageNumber <= 1}>
            Previous
          </Button>

          <Typography variant="body2">
            Page {pageNumber} of {numPages || "?"}
          </Typography>

          <Button
            size="small"
            onClick={nextPage}
            disabled={pageNumber >= (numPages || 1)}
          >
            Next
          </Button>

          {onDownload && (
            <Button
              size="small"
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={onDownload}
            >
              Download
            </Button>
          )}
        </Stack>
      </Box>

      {/* PDF Content */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          p: 2,
          backgroundColor: "#f5f5f5",
          minHeight: 600,
        }}
      >
        {loading && (
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            sx={{ minHeight: 400 }}
          >
            <CircularProgress size={40} />
            <Typography variant="body2" sx={{ mt: 2 }}>
              Loading PDF...
            </Typography>
          </Box>
        )}

        <Document
          file={url}
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={onDocumentLoadError}
          loading=""
        >
          <Page
            pageNumber={pageNumber}
            scale={1.2}
            renderTextLayer={false}
            renderAnnotationLayer={false}
          />
        </Document>
      </Box>
    </Box>
  );
};

export default PdfViewer;
