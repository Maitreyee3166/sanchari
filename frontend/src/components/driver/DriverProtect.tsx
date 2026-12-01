import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../../hooks/useRedux";

const DriverProtect = () => {
  const { isAuthenticate, role } = useAppSelector((state) => state.auth);
  const isProtected = isAuthenticate && role === "driver";
  return (
    <>{isProtected ? <Outlet /> : <Navigate to="/" />}</>
  );
}

export default DriverProtect;


