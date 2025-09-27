// PrivateRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const isAuthenticated = Boolean(sessionStorage.getItem("access_token")); 

  if (!isAuthenticated) {
    return <Navigate to="/validatetoken" replace />;
  }

  return children;
};

export default PrivateRoute;
