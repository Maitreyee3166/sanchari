import {
  IconButton,
  Rating,
  Stack,
  Switch,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { Ban, Eye, Trash2, UserCheck } from "lucide-react";
import { FiAlertCircle } from "react-icons/fi";
import type { DriverRowProps } from "../../types/interface/user/user.interface";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { deleteUserThunk, getAdminDriversThunk, getDriverApplicationByIdThunk, getUserStatusThunk, handleOpenApplicationDialog } from "../../store/slice/admin.slice";
import { toast } from "sonner";
import ApplicationDialog from "./ApplicationDialog";


const DriverRow = ({ driver }: DriverRowProps) => {

  const dispatch = useAppDispatch();
  const { isLoading,
  adminDrivers,
  pagination,
  selectedDriver,
  isApplicationDialogOpen,
 } = useAppSelector(
    (state) => state.admin
  );

  const handleStatuschange = async (id: string) => {
    const response = await dispatch(getUserStatusThunk(id)).unwrap();
    if (response.success) {
      toast.success(response.message);
    } else {
      toast.error(response.message);
    }
  };

  const handleDelete = async (id: string) => {
    const response = await dispatch(deleteUserThunk(id)).unwrap();
    if (response.success) {
      dispatch(
        getAdminDriversThunk({
          page: pagination.page,
          limit: pagination.limit,
        }),
      );
      toast.success(response.message);
    } else {
      toast.error(response.message);
    }
  };

  const handleViewDriver = (id: string) => {
    dispatch(getDriverApplicationByIdThunk(id));
  };

  return (
    <>
      {!driver ? (
        <TableRow>
          <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
            <Typography color="text.secondary">No User found.</Typography>
          </TableCell>
        </TableRow>
      ) : (
        <TableRow
          sx={{
            "& td": {
              borderBottom: "1px solid #edf0f5",
            },
          }}
          
        >
          {/* <TableCell>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Avatar
            sx={{
              width: 42,
              height: 42,
              bgcolor: "#d1fae5",
              color: "#047857",
              fontWeight: 800,
              fontSize: 15,
            }}
          >
            {user.name.charAt(0)}
          </Avatar>

          <Box>
            <Typography sx={{ fontSize: 13, fontWeight: 700 }} color="#172033">
              {user.name}
            </Typography>

            <Typography color="#94a0b1" sx={{ fontSize: 12, marginTop: 1 }}>
              {user.email}
            </Typography>
          </Box>
        </Stack>
      </TableCell> */}
          <TableCell>
            <Typography sx={{ fontSize: 13 }} color="#475569">
              {driver.name}
            </Typography>
          </TableCell>
          <TableCell>
            <Typography sx={{ fontSize: 13 }} color="#475569">
              {driver.email}
            </Typography>
          </TableCell>

          <TableCell>
            <Typography sx={{ fontSize: 13 }} color="#475569">
              {driver.phone}
            </Typography>
          </TableCell>

          {/* <TableCell>
        <Typography sx={{ fontSize: 13 }} color="#64748b">
          {user.isVerified}
        </Typography>
      </TableCell> */}

          {/* <TableCell>
        <Typography sx={{ fontSize: 14, fontWeight: 700 }} color="#172033">
          {user.isActive}
        </Typography>
      </TableCell> */}

          {/* <TableCell>
          {new Date(driver?.createdAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </TableCell> */}

          <TableCell>
            <Typography sx={{ fontSize: 13 }} color="#475569">
              {driver.application.vehicleModel}
            </Typography>
          </TableCell>

          <TableCell>
            <Typography sx={{ fontSize: 13 }} color="#475569">
              {driver.application.vehicleType[0].toUpperCase() + driver.application.vehicleType.slice(1, driver.application.vehicleType.length)}
            </Typography>
          </TableCell>

          <TableCell>
            <Typography sx={{ fontSize: 13 }} color="#475569">
              {driver.application.licenseNumber}
            </Typography>
          </TableCell>

          <TableCell>
            <Typography sx={{ fontSize: 13 }} color="#475569">
              5
            </Typography>
          </TableCell>

          <TableCell align="center">
            {/* value={driver.rating || 0} */}
            <Rating
              value={4 / 10}
              max={1}
              precision={0.5}
              readOnly
              size="small"
            />
            <Typography sx={{ fontSize: 12, color: "#475569" }}>
              4.0 / 10
            </Typography>
          </TableCell>

          <TableCell align="center">
            {driver.isVerified ? (
              <UserCheck size={20} color="#16a34a" />
            ) : (
              <FiAlertCircle size={20} color="#dc2626" />
            )}
          </TableCell>

          <TableCell>
            <Switch
              checked={driver.isActive}
              onChange={() => handleStatuschange(driver._id)}
              color="success"
            />
          </TableCell>

          <TableCell align="center">
            <Stack
              direction="row"
              sx={{ justifyContent: "center", spacing: 0.5 }}
            >
              <Tooltip title="View User">
                <IconButton
                  size="small"
                  onClick={() => handleViewDriver(driver._id)}
                  sx={{
                    color: "#2563eb",
                    bgcolor: "#eff6ff",
                    borderRadius: 1.5,
                  }}
                >
                  <Eye size={16} />
                </IconButton>
               
              </Tooltip>
              
              <Tooltip title="Block User">
                <IconButton
                  size="small"
                  sx={{
                    color: driver.isActive === true ? "#059669" : "#d97706",
                    bgcolor: driver.isActive === true ? "#ecfdf5" : "#fffbeb",
                    borderRadius: 1.5,
                  }}
                >
                  {driver.isActive === false ? (
                    <UserCheck size={16} />
                  ) : (
                    <Ban size={16} />
                  )}
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete User">
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => handleDelete(driver._id)}
                >
                  <Trash2 size={17} />
                </IconButton>
              </Tooltip>
            </Stack>
          </TableCell>
        </TableRow>

      )}
       
    </>
  );
};

export default DriverRow;
