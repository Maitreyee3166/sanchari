import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { useEffect } from "react";
import { setLimit, setNext, setPrev, getAdminDriversThunk } from "../../store/slice/admin.slice";

import {
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import DriverRow from "./DriverRow";
import ApplicationDialog from "./ApplicationDialog";

const DriverTable = () => {
  const dispatch = useAppDispatch();
  const { isLoading, isError, adminDrivers, pagination } = useAppSelector(
    (state) => state.admin,
  );

  useEffect(() => {
    dispatch(
      getAdminDriversThunk({
        page: pagination.page,
        limit: pagination.limit,
      }),
    );
  }, [dispatch, pagination.page, pagination.limit]);


  console.log("Drivers in table", adminDrivers);

  return (
    <>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 950 }}>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "#f8fafc",
                "& th": {
                  color: "#8490a3",
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: "0.6px",
                  borderBottom: "1px solid #edf0f5",
                  py: 2,
                },
              }}
            >
              {[
                "Name",
                "Email",
                "Phone Number",
                // "Joined Date",
                "Vehicle",
                "Vehicle Type",
                "License Number",
                "Total Rides",
                "Rating",
                "Verified",
                "Status",
                "Actions",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    color: "#fff",
                    fontWeight: 600,
                    textAlign: heading === "Actions" ? "center" : "left",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell align="center" colSpan={11} sx={{ py: 6 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) :adminDrivers?.length > 0 ? (
              adminDrivers.map((driver) => (
                <DriverRow key={driver._id} driver={driver} />
              ))
            ) : (
              <TableRow>
                <TableCell align="center" colSpan={11}>
                  No drivers found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <ApplicationDialog />

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 2,
        }}
      >
        <Box>
          <Select
            value={pagination?.limit}
            onChange={(e) => dispatch(setLimit(Number(e.target.value)))}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={15}>15</MenuItem>
            <MenuItem value={20}>20</MenuItem>
          </Select>
        </Box>
        <Box>
          <Typography>
            {pagination?.page} of {pagination?.totalPages} , Result :{" "}
            {pagination?.totalUsers}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Button
            variant="outlined"
            disabled={pagination?.page === 1}
            onClick={() => dispatch(setPrev())}
          >
            Prev
          </Button>
          {pagination?.page}
          <Button variant="outlined" onClick={() => dispatch(setNext())}>
            {" "}
            Next
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default DriverTable;
