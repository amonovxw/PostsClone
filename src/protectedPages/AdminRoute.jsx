import React from "react";
import { Navigate } from "react-router";

const AdminRoute = ({ children }) => {
  const roles = JSON.parse(localStorage.getItem("roles")) || [];

  if (!roles.includes("ROLE_ADMIN")) {
    return <Navigate to={"/"} replace />;
  }

  return children;
};

export default AdminRoute;
