import {
  Users,
  CarFront,
  Route,
  MessageSquareWarning,
  CalendarDays,
  ChartColumnIncreasing,
} from "lucide-react";

import type { DashboardQuickAction, DashboardStatCard } from "../../types/interface/admin/dashboard.interface";

export const dashboardStatsCards: DashboardStatCard[] = [
  {
    title: "Total Users",
    key: "totalUsers",
    icon: Users,
    color: "primary.main",
    bg: "#E5F5F0",
  },
  {
    title: "Verified Drivers",
    key: "verifiedDrivers",
    icon: CarFront,
    color: "info.main",
    bg: "#EAF1FF",
  },
  {
    title: "Total Rides",
    key: "totalRides",
    icon: Route,
    color: "success.main",
    bg: "#E6F6EC",
  },
  {
    title: "Total Complaints",
    key: "totalComplaints",
    icon: MessageSquareWarning,
    color: "error.main",
    bg: "#FDECEC",
  },
];


export const dashboardQuickActions: DashboardQuickAction[] = [
  {
    title: "Manage Bookings",
    icon: CalendarDays,
    path: "/admin/bookings",
  },
  {
    title: "View Users",
    icon: Users,
    path: "/admin/users",
  },
  {
    title: "Manage Drivers",
    icon: CarFront,
    path: "/admin/drivers",
  },
  {
    title: "View Reports",
    icon: ChartColumnIncreasing,
    path: "/admin/reports",
  },
];



export const recentBookingHeadings = [
  "Booking ID",
  "Passenger",
  "Route",
  "Driver",
  "Fare",
  "Status",
] as const;

export const getBookingStatusColor = (
  status: string
): "primary" | "success" | "warning" | "error" | "default" => {
  switch (status?.toLowerCase()) {
    case "confirmed":
      return "primary";

    case "completed":
      return "success";

    case "pending":
      return "warning";

    case "cancelled":
      return "error";

    default:
      return "default";
  }
};



