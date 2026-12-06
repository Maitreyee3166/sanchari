import { Outlet } from "react-router-dom"
import Footer from "./Footer"
import Navbar from "./Navbar"

const UserWrapper = () => {
  return (
    <>
    {/* <div className="min-h-screen bg-[#f8faf9] text-slate-900"> */}
    <div className="relative isolate min-h-screen bg-[#f8faf9] text-slate-900">
      {/* Navbar */}
      <Navbar />
      <Outlet />
      {/* Footer */}
      <Footer />
    </div>
    </>
  )
}

export default UserWrapper;
