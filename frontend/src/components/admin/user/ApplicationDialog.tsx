
// import {
//   Avatar,
//   Box,
//   Button,
//   Chip,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   Divider,
//   Grid,
//   IconButton,
//   Stack,
//   TextField,
//   Typography,
// } from "@mui/material";

// import {
//   X,
//   UserRound,
//   CarFront,
//   FileText,
//   CheckCircle2,
//   XCircle,
// } from "lucide-react";

// import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

// import {
//   handleCloseApplicationDialog,
//   handleRejectionReason,
//   reviewDriverApplicationThunk,
// } from "../../../store/slice/admin.slice";
// import { toast } from "sonner";

// const ApplicationDialog = () => {
//   const dispatch = useAppDispatch();

//   const {
//     isApplicationDialogOpen,
//     selectedDriver,
//     isLoading,
//     rejectionReason,
//   } = useAppSelector((state) => state.admin);

//   const application = selectedDriver?.application;

//   const handleClose = () => {
//     dispatch(handleCloseApplicationDialog());
//   };

//   if (!selectedDriver && !isLoading) return null;

//   const handleReviewApplication = async (
//     status: "approved" | "rejected",
//   ) => {
//     if (!selectedDriver?._id) {
//       toast.error("Driver information not found");
//       return;
//     }

//     try {
//       const response = await dispatch(
//         reviewDriverApplicationThunk({
//           userId: selectedDriver._id,
//           status,
//           ...(status === "rejected" && rejectionReason.trim()
//             ? { rejectionReason: rejectionReason.trim() }
//             : {}),
//         }),
//       ).unwrap();

//       toast.success(response.message || "Application reviewed successfully");
//     } catch (error: any) {
//       toast.error(error?.message || "Failed to review application");
//     }
//   };

//   return (
//     <Dialog
//       open={isApplicationDialogOpen}
//       onClose={handleClose}
//       fullWidth
//       maxWidth="md"
//     // PaperProps={{
//     //   sx: {
//     //     borderRadius: 3,
//     //     overflow: "hidden",
//     //   },
//     // }}
//     >
//       {/* Header */}
//       <DialogTitle
//         sx={{
//           px: 3,
//           py: 2.5,
//           bgcolor: "#0f172a",
//           color: "#fff",
//         }}
//       >
//         <Stack sx={{ direction: "row", alignItems: "center", justifyContent: "between" }}>
//           <Box>
//             <Typography sx={{ fontSize: 19, fontWeight: 800 }}>
//               Driver Application Review
//             </Typography>

//             <Typography sx={{ fontSize: 12, mt: 0.5 }} color="#94a3b8" >
//               Review driver details before making a decision
//             </Typography>
//           </Box>

//           <IconButton onClick={handleClose} sx={{ color: "#fff" }}>
//             <X size={20} />
//           </IconButton>
//         </Stack>
//       </DialogTitle>

//       <DialogContent sx={{ p: 3, bgcolor: "#f8fafc" }}>
//         {isLoading ? (
//           <Box sx={{ py: 8, textAlign: "center" }}>
//             Loading application details...
//           </Box>
//         ) : selectedDriver ? (
//           <Stack sx={{ spacing: 3, mt: 1 }}>
//             {/* Driver Profile */}
//             <Box
//               sx={{
//                 bgcolor: "#fff",
//                 border: "1px solid #e2e8f0",
//                 borderRadius: 2.5,
//                 p: 2.5,
//               }}
//             >
//               <Stack
//                 sx={{
//                   direction: "row",
//                   alignItems: "center",
//                   justifyContent: "between",
//                   gap: 2
//                 }}
//               >
//                 <Stack sx={{ direction: "row", alignItems: "center", gap: 2 }}>
//                   <Avatar
//                     sx={{
//                       width: 55,
//                       height: 55,
//                       bgcolor: "#dbeafe",
//                       color: "#1d4ed8",
//                     }}
//                   >
//                     <UserRound size={27} />
//                   </Avatar>

//                   <Box>
//                     <Typography sx={{ fontWeight: 800 }} color="#172033">
//                       {selectedDriver.name}
//                     </Typography>

//                     <Typography sx={{ fontSize: 13 }} color="#64748b">
//                       {selectedDriver.email}
//                     </Typography>

//                     <Typography sx={{ fontSize: 13 }} color="#64748b">
//                       {selectedDriver.phone}
//                     </Typography>
//                   </Box>
//                 </Stack>

//                 <Chip
//                   label={application?.status || "Pending"}
//                   color="warning"
//                   size="small"
//                   sx={{ fontWeight: 700, textTransform: "capitalize" }}
//                 />
//               </Stack>
//             </Box>

//             {/* Vehicle Details */}
//             <Box
//               sx={{
//                 bgcolor: "#fff",
//                 border: "1px solid #e2e8f0",
//                 borderRadius: 2.5,
//                 p: 2.5,
//               }}
//             >
//               <Stack sx={{ direction: "row", alignItems: "center", gap: 1, mb: 2 }}>
//                 <CarFront size={20} color="#2563eb" />
//                 <Typography sx={{ fontWeight: 800 }} color="#172033">
//                   Vehicle Information
//                 </Typography>
//               </Stack>

//               <Grid container spacing={2}>
//                 {[
//                   {
//                     label: "Vehicle Model",
//                     value: application?.vehicleModel,
//                   },
//                   {
//                     label: "Vehicle Type",
//                     value: application?.vehicleType,
//                   },
//                   {
//                     label: "License Number",
//                     value: application?.licenseNumber,
//                   },
//                 ].map((item) => (
//                   <Grid size={{ xs: 12, sm: 4 }} key={item.label}>
//                     <Typography sx={{
//                       fontSize: 11,
//                       mb: 0.5
//                     }} color="#94a3b8" >
//                       {item.label}
//                     </Typography>

//                     <Typography
//                       sx={{
//                         fontSize: 14,
//                         fontWeight: 700
//                       }}
//                       color="#334155"
//                     >
//                       {item.value || "Not provided"}
//                     </Typography>
//                   </Grid>
//                 ))}
//               </Grid>
//             </Box>

//             {/* Documents */}
//             <Box
//               sx={{
//                 bgcolor: "#fff",
//                 border: "1px solid #e2e8f0",
//                 borderRadius: 2.5,
//                 p: 2.5,
//               }}
//             >
//               <Stack sx={{ direction: "row", alignItems: "center", gap: 1, mb: 2 }}>
//                 <FileText size={20} color="#2563eb" />
//                 <Typography sx={{ fontWeight: 800 }} color="#172033">
//                   Submitted Documents
//                 </Typography>
//               </Stack>

//               <Stack spacing={1.5}>
//                 {[
//                   {
//                     label: "Driving Licence",
//                     url: application?.licenseImage,
//                   },
//                   // {
//                   //   label: "Vehicle Registration Certificate",
//                   //   url: application?.rcImage,
//                   // },
//                   // {
//                   //   label: "Vehicle Insurance",
//                   //   url: application?.insuranceImage,
//                   // },
//                 ].map((document) => (
//                   <Stack
//                     key={document.label}

//                     sx={{
//                       p: 1.5,
//                       border: "1px solid #e2e8f0",
//                       borderRadius: 2,
//                       direction: "row",
//                       alignItems: "center",
//                       justifyContent: "between"
//                     }}
//                   >
//                     <Stack sx={{ direction: "row", alignItems: "center", gap: 1 }}>
//                       <FileText size={18} color="#64748b" />

//                       <Box>
//                         <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
//                           {document.label}
//                         </Typography>

//                         <Typography sx={{ fontSize: 11 }} color="#94a3b8">
//                           {document.url ? "Document uploaded" : "Not uploaded"}
//                         </Typography>
//                       </Box>
//                     </Stack>

//                     {document.url ? (
//                       <Button
//                         size="small"
//                         onClick={() => window.open(document.url, "_blank")}
//                       >
//                         View
//                       </Button>
//                     ) : (
//                       <Chip
//                         label="Missing"
//                         color="error"
//                         size="small"
//                       />
//                     )}
//                   </Stack>
//                 ))}
//               </Stack>
//             </Box>

//             {/* Rejection Reason */}
//             <Box
//               sx={{
//                 bgcolor: "#fff",
//                 border: "1px solid #e2e8f0",
//                 borderRadius: 2.5,
//                 p: 2.5,
//               }}
//             >
//               <Typography
//                 component="div"
//                 sx={{ fontWeight: 800, mb: 1 }}
//                 color="#172033"
//               >
//                 Rejection Reason

//                 <Typography
//                   component="span"
//                   sx={{
//                     fontSize: 12,
//                     color: "#94a3b8",
//                     ml: 1,
//                   }}
//                 >
//                   (Optional)
//                 </Typography>
//               </Typography>

//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 placeholder="Enter the reason if you decide to reject this application..."
//                 value={rejectionReason}
//                 onChange={(e) =>
//                   dispatch(handleRejectionReason(e.target.value))
//                 }
//                 size="small"
//               />
//             </Box>
//           </Stack>
//         ) : null}
//       </DialogContent>

//       {/* Actions */}
//       <Divider />

//       <DialogActions
//         sx={{
//           px: 3,
//           py: 2,
//           bgcolor: "#fff",
//           gap: 1,
//         }}
//       >
//         <Button
//           onClick={handleClose}
//           sx={{ color: "#64748b", mr: "auto" }}
//         >
//           Cancel
//         </Button>

//         <Button
//           variant="outlined"
//           color="error"
//           startIcon={<XCircle size={17} />}
//           disabled={isLoading || !selectedDriver}
//           // disabled={isLoading}
//           onClick={() => handleReviewApplication("rejected")}
//         >
//           Reject Application
//         </Button>

//         <Button
//           variant="contained"
//           color="success"
//           startIcon={<CheckCircle2 size={17} />}
//           disabled={isLoading || !selectedDriver}
//           onClick={() => handleReviewApplication("approved")}
//         >
//           Approve Application
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// export default ApplicationDialog;


import {
  Box,
  Dialog,
  DialogContent,
  Stack,
} from "@mui/material";

import { useAppSelector } from "../../../hooks/useRedux";

import ApplicationHeader from "./ApplicationHeader";
import DriverProfile from "./DriverProfile";
import VehicleDetails from "./VehicleDetails";
import ApplicationDocuments from "./ApplicationDocuments";
import RejectionReason from "./RejectionReason";
import ApplicationActions from "./ApplicationActions";


const ApplicationDialog = () => {
  const {
    isApplicationDialogOpen,
    selectedDriver,
    isLoading,
  } = useAppSelector((state) => state.admin);

  if (!selectedDriver && !isLoading) return null;

  return (
    <Dialog
      open={isApplicationDialogOpen}
      onClose={() => {
        // Closing is handled by the header and Cancel button.
      }}
      fullWidth
      maxWidth="md"
    >
      <ApplicationHeader />

      <DialogContent
        sx={{
          p: 3,
          bgcolor: "#f8fafc",
        }}
      >
        {isLoading ? (
          <Box sx={{ py: 8, textAlign: "center" }}>
            Loading application details...
          </Box>
        ) : selectedDriver ? (
          <Stack spacing={3} sx={{ mt: 1 }}>
            <DriverProfile />

            <VehicleDetails />

            <ApplicationDocuments />

            <RejectionReason />
          </Stack>
        ) : null}
      </DialogContent>

      <ApplicationActions />
    </Dialog>
  );
};

export default ApplicationDialog;