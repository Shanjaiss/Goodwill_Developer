import React from "react";
import { AppLayout } from "./AppLayout";
import { useNavigate } from "react-router-dom";
import { LogoutOutlined } from "@ant-design/icons";
import { Typography } from "antd";

const { Text } = Typography;

const AppLayoutController = () => {
  const navigate = useNavigate();

  const navMenuItems = [
    { key: "apps", label: "My Apps", path: "/myapps" },
    { key: "profile", label: "Profile", path: "/profile" },
    {
      key: "requestFeature",
      label: "API Docs",
      path: "/api",
    },
  ];


  const handleMenuClick = ({ key }) => {
    const item = navMenuItems.find((i) => i.path === key);
    if (!item) return;

      if (item.key === "requestFeature") {
      window.location.href = "/api";
      return;
    }

    if (item.path === "/") {
      window.location.href = "/";
    } else if ( item.path.startsWith("http")){
      window.open(item.path, "_self");
    } else {
      navigate(item.path);
    }
  };
  const user = JSON.parse(sessionStorage.getItem("user")) || {};

  const profileMenuItems = [
    {
      key: "name",
      label: <Text>{user.name}</Text>,
      disabled: true,
    },
    {
      key: "client_id",
      label: <Text style={{ fontSize: 12 }}>{user.client_id}</Text>,
      disabled: true,
    },

    {
      key: "email",
      label: <Text style={{ fontSize: 12 }}>{user.email}</Text>,
      disabled: true,
    },
    { key: "divider", type: "divider" },
    {
      key: "logout",
      label: "Logout",
      icon: <LogoutOutlined />,
      onClick: () => {
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("access_token");
        document.cookie =
          "arwlgn=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        window.location.href = "/";
      },
    },
  ];

  return (
    <AppLayout
      navMenuItems={navMenuItems}
      handleMenuClick={handleMenuClick}
      profileMenuItems={profileMenuItems}
      user={user}
    />
  );
};

export default AppLayoutController;
