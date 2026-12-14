import {
    TableHead,
    TableRow,
    TableCell,
} from "@mui/material";

const BookingTableHeader = () => {
    const headings = [
        "Booking ID",
        "Rider",
        "Driver",
        "Pickup",
        "Departure",
        "Date & Time",
        "Fare",
        "Payment",
        "Status",
        "Actions",
    ];

    return (
        <TableHead>
            <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                {headings.map((heading) => (
                    <TableCell
                        key={heading}
                        sx={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: "#64748B",
                            whiteSpace: "nowrap",
                        }}
                    >
                        {heading}
                    </TableCell>
                ))}
            </TableRow>
        </TableHead>
    );
};

export default BookingTableHeader;
