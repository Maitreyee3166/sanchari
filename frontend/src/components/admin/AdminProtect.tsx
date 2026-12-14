import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../../hooks/useRedux";

const AdminProtect = () => {
  const { isAuthenticate, role } = useAppSelector((state) => state.auth);
  const isProtected = isAuthenticate && role === "admin";
  return (
    <>{isProtected ? <Outlet /> : <Navigate to="/" />}</>
  );
};

export default AdminProtect;
