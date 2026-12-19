import {
  Paper,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import ReviewsTableHeader from "./ReviewsTableHeader";
import ReviewTableContent from "./ReviewsTableContent";


const ReviewsTable = () => {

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
    </Paper>
  );
};

export default ReviewsTable;
