import React, { useState } from "react";
import { message } from "antd";
import { dispatcher } from "../../../../service/FLCommonService";
import { RegenerateApiSecret } from "./RegenerateApiSecret";

const RegenerateApiSecretController = ({
  visible,
  onClose,
  app_id,
  onSuccess,
}) => {
  const [loading, setLoading] = useState(false);

  const handleRegenerate = async () => {
    if (!app_id) {
      message.error("App ID is missing.");
      return;
    }

    setLoading(true);
    try {
      const result = await dispatcher({
        url: "developer/regenerateapi",
        method: "post",
        payload: { app_id: app_id },
      });

      if (result?.status === "success") {
        message.success("API Secret regenerated successfully!");
        onSuccess?.(result.data);
        onClose();
      } else {
        message.error(result?.message || "Failed to regenerate API Secret.");
      }
    } catch (err) {
      message.error("Something went wrong.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <RegenerateApiSecret
      visible={visible}
      onClose={onClose}
      handleRegenerate={handleRegenerate}
      loading={loading}
    />
  );
};

export default RegenerateApiSecretController;
