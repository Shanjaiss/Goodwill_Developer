import React, { lazy } from "react";
import { Navigate } from "react-router-dom";

const LoginController = lazy(() => import("./LoginController"));

const LoginRoutes = [
  {
    path: "/",
    element: <Navigate to="validatetoken" replace />,
  },
  {
    path: "/validatetoken",
    element: <LoginController />,
  },
];

export default LoginRoutes;
