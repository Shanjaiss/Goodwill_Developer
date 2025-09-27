// AppRoutes.jsx
import React, { lazy } from "react";
import PrivateRoute from "../../components/PrivateRoute";
// Lazy-loaded components

const AppLayoutController = lazy(() => import("../Layout/AppLayoutController"));
const MyAppController = lazy(() => import("./MyAppController"));
const CreateAppController = lazy(() =>
  import("./CreateApp/CreateAppController")
);
const EditAppController = lazy(() => import("./EditApp/EditAppController"));

const AppRoutes = [
  {
    path: "/",
    element: (
      <PrivateRoute>
        <AppLayoutController />
     </PrivateRoute> 
    ),
    children: [
      {
        path: "myapps",
        element: <MyAppController />,
      },
      {
        path: "create",
        element: <CreateAppController />,
      },
      {
        path: "edit",
        element: <EditAppController />,
      },
    ],
  },
];

export default AppRoutes;
