import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Box } from "@mui/material";

const AdminWrapper = () => {
  return (
    <>
      <Header />
      <Box className="flex min-h-screen bg-[#f8fafc]">
        <Sidebar/>

        <Box className="min-w-0 flex-1">
    
          <Box className="p-4 sm:p-6 lg:p-8">
            <Outlet />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default AdminWrapper;
