import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import { paths } from "../../models/data/drwerItems";

const ProtectedRoute = ({ children }) => {
  const token = Cookies.get("token");
  // console.log(token)
  if (!token) {
    return <Navigate to={paths.auth.login} />;
  }
  return children;
};

export default ProtectedRoute;
