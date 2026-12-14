
import {
  Wallet,
  CarFront,
  Star,
  CalendarDays,
  Navigation,
  Users,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface Ride {
  id: string;
  rider: string;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  fare: number;
  status: "Upcoming" | "Completed" | "Pending";
}

export interface DashboardCard {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
  bg: string;
}

export const initialRides: Ride[] = [
  {
    id: "RD-1001",
    rider: "Priya Das",
    pickup: "Salt Lake",
    destination: "Park Street",
    date: "19 Nov 2026",
    time: "10:30 AM",
    fare: 250,
    status: "Upcoming",
  },
  {
    id: "RD-1002",
    rider: "Amit Roy",
    pickup: "Howrah",
    destination: "Esplanade",
    date: "19 Nov 2026",
    time: "12:00 PM",
    fare: 180,
    status: "Upcoming",
  },
  {
    id: "RD-1003",
    rider: "Sneha Paul",
    pickup: "Dum Dum",
    destination: "Sealdah",
    date: "18 Nov 2026",
    time: "09:00 AM",
    fare: 150,
    status: "Completed",
  },
  {
    id: "RD-1004",
    rider: "Arjun Das",
    pickup: "New Town",
    destination: "Howrah",
    date: "18 Nov 2026",
    time: "04:30 PM",
    fare: 320,
    status: "Completed",
  },
];

export const dashboardStats: DashboardCard[] = [
  {
    title: "Total Earnings",
    value: "₹470",
    icon: Wallet,
    color: "#059669",
    bg: "#ECFDF5",
  },
  {
    title: "Completed Rides",
    value: "128",
    icon: CarFront,
    color: "#2563EB",
    bg: "#EFF6FF",
  },
  {
    title: "Upcoming Rides",
    value: "2",
    icon: CalendarDays,
    color: "#D97706",
    bg: "#FEF3C7",
  },
  {
    title: "Average Rating",
    value: "4.8",
    icon: Star,
    color: "#7C3AED",
    bg: "#F3E8FF",
  },
];

export const weeklyEarnings = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 75 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 65 },
  { day: "Sat", value: 100 },
  { day: "Sun", value: 80 },
];

export const dashboardQuickActions = [
  {
    title: "Find Ride Requests",
    subtitle: "Discover riders travelling your way",
    icon: Navigation,
    color: "#059669",
    bg: "#ECFDF5",
    path: "/driver/ride-requests",
  },
  {
    title: "My Rides",
    subtitle: "View and manage your bookings",
    icon: CarFront,
    color: "#2563EB",
    bg: "#EFF6FF",
    path: "/driver/my-rides",
  },
  {
    title: "Earnings & Payments",
    subtitle: "Track your income and payouts",
    icon: Wallet,
    color: "#7C3AED",
    bg: "#F3E8FF",
    path: "/driver/earnings",
  },
  {
    title: "My Profile",
    subtitle: "Manage your vehicle and documents",
    icon: Users,
    color: "#D97706",
    bg: "#FEF3C7",
    path: "/driver/profile",
  },
];

export const driverProfile = {
  name: "Rahul Sharma",
  id: "DR-1001",
  vehicle: "Honda Activa",
  vehicleNumber: "WB 02 AB 1234",
  rating: "4.8 / 5",
};
