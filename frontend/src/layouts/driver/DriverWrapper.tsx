
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import DriverSidebar from "./Sidebar";
import Header from "./Header";

const DriverWrapper = () => {
  
  return (
    <>
      <Header />
      <Box className="flex min-h-screen bg-[#f8fafc]">
        <DriverSidebar
          // open={sidebarOpen}
          // onClose={() => setSidebarOpen(false)}
        />

        <Box className="min-w-0 flex-1">
    
          <Box className="p-4 sm:p-6 lg:p-8">
            <Outlet />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default DriverWrapper;
