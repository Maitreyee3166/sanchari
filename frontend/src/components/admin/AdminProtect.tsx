// import { type ReactNode } from "react";
// import { Navigate } from "react-router-dom";
// import { useAppSelector } from "../../hooks/useRedux";

// const AdminProtect = ({ children }: { children: ReactNode }) => {
//   const { isAuthenticate, role } = useAppSelector((state) => state.auth);
//   const isProtected = isAuthenticate && role === "admin";
//   return (
//     <>{isProtected ? <> {children}</> : <Navigate to="/admin/dashboard" />}</>
//   );
// };

// export default AdminProtect;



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
