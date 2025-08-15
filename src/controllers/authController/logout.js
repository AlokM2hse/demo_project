import Cookies from "js-cookie";
import { paths } from "@/models/data/drwerItems"; 

export const logout = () => {
  Cookies.remove("authToken", { secure: true, sameSite: "strict" });
  window.location.href = paths.auth.login;
};
