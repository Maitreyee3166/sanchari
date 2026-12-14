import { TableCell, TableHead, TableRow } from "@mui/material";

const RideTableHeading = () => {
  return (
    <TableHead>
      <TableRow sx={{ bgcolor: "#F8FAFC" }}>
        {["Rider", "Route", "Date & Time", "Fare", "Status"].map((item) => (
          <TableCell
            key={item}
            sx={{ fontSize: 12, fontWeight: 700, color: "#64748B" }}
          >
            {item}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
};

export default RideTableHeading;
