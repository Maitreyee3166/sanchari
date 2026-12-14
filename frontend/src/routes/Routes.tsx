import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/user/Home";
import UserWrapper from "../layouts/user/UserWrapper";
import About from "../pages/user/About";
import Contact from "../pages/user/Contact";
import Ride from "../pages/user/Ride";
import NotFound from "../pages/NotFound";
import AdminWrapper from "../layouts/admin/AdminWrapper";
import AdminDashboard from "../pages/admin/Dashboard";
import Safety from "../pages/user/Safety";
import Users from "../pages/admin/Users";
import Drivers from "../pages/admin/Drivers";
import Settings from "../pages/admin/Settings";
import Reviews from "../pages/admin/Reviews";
import Rides from "../pages/admin/Rides";
import SafetyAndComplaints from "../pages/admin/SafetyAndComplaints";
import ReportsAnalytics from "../pages/admin/ReportsAnalytics";
import Bookings from "../pages/admin/Bookings";
import Payments from "../pages/admin/Payments";
import DriverWrapper from "../layouts/driver/DriverWrapper";
import DriverDashboard from "../pages/driver/Dashboard";
import RideRequests from "../pages/driver/RideRequests";
import MyRides from "../pages/driver/MyRides";
import Earnings from "../pages/driver/Earnings";
import DriverReviews from "../pages/driver/Reviews";
import Profile from "../pages/driver/Profile";
import SafetyCenter from "../pages/driver/SafetyCenter";
import DriverComplaints from "../pages/driver/DriverComplaints";
import AuthenticationProtect from "../components/auth/AuthenticationProtect";
import AdminProtect from "../components/admin/AdminProtect";
import DriverProtect from "../components/driver/DriverProtect";
import MyBookedRide from "../pages/user/MyBookedRide";
import DriverActiveRide from "../components/driver/DriverActiveRide";
import HelpSupport from "../pages/driver/HelpSupport";

const routes = createBrowserRouter([

  {
    path: "/",
    element: <UserWrapper />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/ride",
        element: <Ride />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },

      {
        path: "/safety",
        element: <Safety />,
      },
      {
        path: "/my-booked-ride",
        element: <MyBookedRide />,
      },
    ],
  },

  {
    path: "/admin",
    element: <AuthenticationProtect />,
    children: [
      {
        path: "",
        element: <AdminProtect />,
        children: [
          {
            path: "",
            element: <AdminWrapper />,
            children: [
              {
                path: "dashboard",
                element: <AdminDashboard />,
              },
              {
                path: "users",
                element: <Users />,
              },
              {
                path: "drivers",
                element: <Drivers />,
              },
              {
                path: "rides",
                element: <Rides />,
              },
              {
                path: "reviews",
                element: <Reviews />,
              },
              {
                path: "payments",
                element: <Payments />,
              },
              {
                path: "safety-and-complaints",
                element: <SafetyAndComplaints />,
              },
              {
                path: "bookings",
                element: <Bookings />,
              },
              {
                path: "reports-and-analytics",
                element: <ReportsAnalytics />,
              },
              {
                path: "settings",
                element: <Settings />,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "/driver",
    element: <AuthenticationProtect />,
    children: [
      {
        path: "",
        element: <DriverProtect />,
        children: [
          {
            path: "",
            element: <DriverWrapper />,
            children: [
              {
                path: "dashboard",
                element: <DriverDashboard />,
              },
              {
                path: "ride-requests",
                element: <RideRequests />,
              },
              {
                path: "my-rides",
                element: <MyRides />,
              },
              {
                path: "earnings",
                element: <Earnings />,
              },
              {
                path: "reviews",
                element: <DriverReviews />,
              },
              {
                path: "payments",
                element: <Payments />,
              },
              {
                path: "safetyandcomplaints",
                element: <SafetyAndComplaints />,
              },
              {
                path: "profile",
                element: <Profile />,
              },
              {
                path: "safety-center",
                element: <SafetyCenter />,
              },
              {
                path: "/driver/support",
                element: <HelpSupport />,
              },
              
              {
                path: "complaints",
                element: <DriverComplaints />,
              },
              {
                path: "active-ride/:bookingId",
                element: <DriverActiveRide />,
              },

              
            ],
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
export default routes;
