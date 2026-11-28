import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { useEffect } from "react";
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
import UserRow from "./UserRow";
import { getAdminUsersThunk, setLimit, setNext, setPrev } from "../../store/slice/admin.slice";

const UserTable = () => {
  const dispatch = useAppDispatch();
  const { isLoading, isError, adminUsers, pagination } = useAppSelector(
    (state) => state.admin,
  );

  useEffect(() => {
    dispatch(
      getAdminUsersThunk({
        page: pagination.page,
        limit: pagination.limit,
      }),
    );
  }, [dispatch, pagination.page, pagination.limit]);

  return (
    <>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 850 }}>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "#f8fafc",
                "& th": {
                  color: "#8490a3",
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.6px",
                  borderBottom: "1px solid #edf0f5",
                  py: 2,
                },
              }}
            >
              {[
                "NAME",
                "EMAIL",
                "PHONE NUMBER",
                "JOINED DATE",
                "VERIFIED",
                "STATUS",
                "ACTIONS",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    color: "#fff",
                    fontWeight: 600,
                    textAlign: heading === "ACTIONS" ? "center" : "left",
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
                <TableCell align="center" colSpan={7} sx={{ py: 6 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : adminUsers?.length > 0 ? (
              adminUsers?.map((user) => (
                <UserRow key={user._id} user={user} />
              ))
            ) : (
                          <TableRow>
                            <TableCell align="center" colSpan={11}>
                              No Users found
                            </TableCell>
                          </TableRow>
                        )}
          </TableBody>
        </Table>
      </TableContainer>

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

export default UserTable;
