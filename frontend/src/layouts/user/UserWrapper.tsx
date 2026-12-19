import { Outlet } from "react-router-dom"
import Footer from "./Footer"
import Navbar from "./Navbar"
import ScrollToTop from "../../pages/ScrollToTop"

const UserWrapper = () => {
  return (
    <>
    {/* <div className="min-h-screen bg-[#f8faf9] text-slate-900"> */}
    <div className="relative isolate min-h-screen bg-[#f8faf9] text-slate-900">
      {/* Navbar */}
      <Navbar />
      <ScrollToTop />
      <Outlet />
      {/* Footer */}
      <Footer />
    </div>
    </>
  )
}

export default UserWrapper;
