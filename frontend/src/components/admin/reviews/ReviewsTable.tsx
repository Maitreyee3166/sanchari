import {
  Paper,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setAdminReviewPage,
  setAdminReviewRowsPerPage,
} from "../../../store/slice/review.slice";

import ReviewsTableHeader from "./ReviewsTableHeader";
import ReviewTableContent from "./ReviewsTableContent";


const ReviewsTable = () => {
  const dispatch = useAppDispatch();

  const {
    adminReviewPage,
    adminReviewRowsPerPage,
    adminReviewPagination,
  } = useAppSelector((state) => state.review);

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #e2e8f0",
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <ReviewsTableHeader />

      <TableContainer>
        <Table sx={{ minWidth: 950 }}>
          <TableHead sx={{ bgcolor: "#f8fafc" }}>
            <TableRow>
              {[
                "User",
                "Driver",
                "Rating",
                "Review",
                "Date",
                "Actions",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{ fontWeight: 700 }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <ReviewTableContent />
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={adminReviewPagination.totalReviews}
        page={adminReviewPage}
        rowsPerPage={adminReviewRowsPerPage}
        onPageChange={(_, newPage) =>
          dispatch(setAdminReviewPage(newPage))
        }
        onRowsPerPageChange={(event) =>
          dispatch(
            setAdminReviewRowsPerPage(
              parseInt(event.target.value, 10)
            )
          )
        }
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Paper>
  );
};

export default ReviewsTable;
