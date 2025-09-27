// AppRoutes.jsx
import React, { lazy } from "react";
import PrivateRoute from "../../components/PrivateRoute";

const AppLayoutController = lazy(() => import("../Layout/AppLayoutController"));
const ProfileController = lazy(() => import("./ProfileController"));
const ProfileRoutes = [
  {
    path: "/",
    element: (
      <PrivateRoute>
        <AppLayoutController />
      </PrivateRoute>
    ),
    children: [
      {
        path: "profile",
        element: <ProfileController />,
      },
    ],
  },
];

export default ProfileRoutes;
