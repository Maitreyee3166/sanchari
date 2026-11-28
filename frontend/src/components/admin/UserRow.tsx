import {
  Chip,
  IconButton,
  Stack,
  Switch,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  Ban,
  Eye,
  Trash2,
  UserCheck,
} from "lucide-react";
import { FiAlertCircle } from "react-icons/fi";
import type { UserRowProps } from "../../types/interface/user/user.interface";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { deleteUserThunk, getAdminUsersThunk, getUserStatusThunk } from "../../store/slice/admin.slice";
import { toast } from "sonner";

const UserRow = ({ user }: UserRowProps) => {

  const dispatch = useAppDispatch();
const { pagination } = useAppSelector(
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
          getAdminUsersThunk({
            page: pagination.page,
            limit: pagination.limit,
          }),
        );
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    };

  return (
    <>
      {!user ? (
        <TableRow>
          <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
            <Typography color="text.secondary">No User found.</Typography>
          </TableCell>
        </TableRow>
      ) : (

      <TableRow sx={{
    "& td": {
      borderBottom: "1px solid #edf0f5",
    },
  }}>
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
            {user.name}
          </Typography>
        </TableCell>
        <TableCell>
          <Typography sx={{ fontSize: 13 }} color="#475569">
            {user.email}
          </Typography>
        </TableCell>

        <TableCell>
          <Typography sx={{ fontSize: 13 }} color="#475569">
            {user.phone}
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

        <TableCell>
          {new Date(user?.createdAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </TableCell>

        <TableCell align="center">
          {user.isVerified ? (
            <UserCheck size={20} color="#16a34a" />
          ) : (
            <FiAlertCircle size={20} color="#dc2626" />
          )}
        </TableCell>
        <TableCell>
          <Switch
            checked={user.isActive}
            onChange={() => handleStatuschange(user._id)}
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
                // onClick={() => setSelectedUser(user)}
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
                  color: user.isActive === true ? "#059669" : "#d97706",
                  bgcolor: user.isActive === true ? "#ecfdf5" : "#fffbeb",
                  borderRadius: 1.5,
                }}
              >
                {user.isActive === false ? (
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
                onClick={() => handleDelete(user._id)}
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

export default UserRow;
