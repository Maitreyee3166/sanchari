import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../../hooks/useRedux";


const AuthenticationProtect = () => {
  const { isAuthenticate } = useAppSelector((state) => state.auth);
  return isAuthenticate ? <Outlet /> : <Navigate to="/" />;
};

export default AuthenticationProtect;
