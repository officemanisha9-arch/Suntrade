import React, { useEffect } from "react";
import { useNavigate, useLocation } from "@tanstack/react-router";

interface Props {
  children: React.ReactNode;
}

const AuthCheck: React.FC<Props> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("admin_token");

    // public routes
    const publicRoutes = [
      "/auth",
      "/auth/register",
    ];

    // if not logged in
    if (
      !token &&
      !publicRoutes.includes(location.pathname)
    ) {
      navigate({
        to: "/auth",
      });
    }

    // if already logged in
    if (
      token &&
      location.pathname === "/auth"
    ) {
      navigate({
        to: "/dashboard",
      });
    }
  }, [location.pathname]);

  return <>{children}</>;
};

export default AuthCheck;