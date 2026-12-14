
import {
  Box,
  Button,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import { FileText, Eye, ExternalLink } from "lucide-react";

import { useAppSelector } from "../../../hooks/useRedux";

const ApplicationDocuments = () => {
  const { selectedDriver } = useAppSelector((state) => state.admin);

  const application = selectedDriver?.application;

  if (!application) return null;

  const documents = [
    {
      label: "Driving Licence",
      url: application.licenseImage,
    },
  ];

  return (
    <Box
      sx={{
        p: 2.5,
        bgcolor: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: 3,
      }}
    >
      {/* Section Header */}
      <Stack
        sx={{
          flexDirection: "row",
          alignItems: "center",
          gap: 1.5,
          mb: 2.5,
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "#e0f2fe",
            borderRadius: 2,
          }}
        >
          <FileText size={21} color="#0284c7" />
        </Box>

        <Box>
          <Typography sx={{ fontSize: 15, fontWeight: 700, color: "#172033" }}>
            Submitted Documents
          </Typography>

          <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
            Verify the uploaded driver documents
          </Typography>
        </Box>
      </Stack>

      {/* Document Cards */}
      <Stack sx={{ gap: 1.5 }}>
        {documents.map((document) => (
          <Box
            key={document.label}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              p: 2,
              border: "1px solid #e2e8f0",
              borderRadius: 2.5,
              bgcolor: "#f8fafc",
              transition: "all 0.2s ease",
              "&:hover": {
                borderColor: "#7dd3fc",
                bgcolor: "#f0f9ff",
              },
            }}
          >
            <Stack
              sx={{
                flexDirection: "row",
                alignItems: "center",
                gap: 1.5,
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "#dbeafe",
                  borderRadius: 2,
                }}
              >
                <FileText size={21} color="#2563eb" />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#172033",
                  }}
                >
                  {document.label}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 11,
                    color: document.url ? "#16a34a" : "#dc2626",
                    mt: 0.4,
                  }}
                >
                  {document.url ? "Document uploaded" : "Document not uploaded"}
                </Typography>
              </Box>
            </Stack>

            {document.url ? (
              <Button
                variant="contained"
                size="small"
                startIcon={<Eye size={16} />}
                endIcon={<ExternalLink size={13} />}
                onClick={() =>
                  window.open(
                    document.url,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
                sx={{
                  flexShrink: 0,
                  px: 2,
                  py: 0.8,
                  borderRadius: 2,
                  bgcolor: "#0284c7",
                  color: "#ffffff",
                  fontSize: 12,
                  fontWeight: 600,
                  textTransform: "none",
                  boxShadow: "none",
                  "&:hover": {
                    bgcolor: "#0369a1",
                    boxShadow: "none",
                  },
                }}
              >
                View
              </Button>
            ) : (
              <Chip
                label="Missing"
                size="small"
                sx={{
                  bgcolor: "#fee2e2",
                  color: "#dc2626",
                  fontWeight: 700,
                  fontSize: 11,
                }}
              />
            )}
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default ApplicationDocuments;
