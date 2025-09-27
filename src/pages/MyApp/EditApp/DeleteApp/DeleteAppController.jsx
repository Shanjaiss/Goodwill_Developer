import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { message } from "antd";
import { DeleteApp } from "./DeleteApp";
import { dispatcher } from "../../../../service/FLCommonService";

const DeleteAppController = ({ visible, onClose, app_id }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (!app_id) {
      message.error("App ID is missing.");
      return;
    }

    setLoading(true);

    try {
      const result = await dispatcher({
        url: "developer/deleteapp",
        method: "post",
        payload: { app_id: app_id },
      });

      if (result?.status === "success") {
        message.success(result.data?.message || "App deleted successfully!");
        navigate("/myapps");
      } else {
        message.error(result?.message || "Failed to delete app.");
      }
    } catch (error) {
      message.error("Something went wrong.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <DeleteApp
      visible={visible}
      onClose={onClose}
      handleDelete={handleDelete}
      loading={loading}
    />
  );
};

export default DeleteAppController;
