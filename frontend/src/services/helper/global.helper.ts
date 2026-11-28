import Cookies from "js-cookie";
export const forceLogout = () => {
  Cookies.remove("accessToken");
  Cookies.remove("refreshToken");
  Cookies.remove("role");
  Cookies.remove("user");
  window.location.href = "/"
};
