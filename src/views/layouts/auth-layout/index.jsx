import { Outlet, Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import { paths } from "@/models/data/drwerItems"; // adjust path to your routes config

const AuthLayout = () => {
  const token = Cookies.get("token");
  // console.log(token)
  if (token) {
    return <Navigate to={paths.dashboard} replace />;
  }
  return <Outlet />;
};

export default AuthLayout;
