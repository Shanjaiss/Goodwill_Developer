import React from "react";
import { Button, Typography, Modal } from "antd";
import "../../../../assets/css/main.css";
import { MinusCircleFilled } from "@ant-design/icons";

export const RegenerateApiSecret = ({
  visible,
  onClose,
  handleRegenerate,
  loading,
}) => {
  return (
    <Modal
      title={
        <div className="generateModal-header">
          <Typography.Text className="generateModal-title">
            <MinusCircleFilled style={{ marginRight: 5, color: "#ffffff" }} />
            REGENERATE API SECRET
          </Typography.Text>
        </div>
      }
      open={visible}
      onCancel={onClose}
      footer={
        <div className="generateModal-footer">
          <Button type="primary" onClick={handleRegenerate} loading={loading}>
            Yes
          </Button>
          <Button type="primary" onClick={onClose} disabled={loading}>
            No
          </Button>
        </div>
      }
      centered
      className="generate-signal-modal"
    >
      <Typography.Text>
        Are you sure you want to regenerate the API secret?
      </Typography.Text>
    </Modal>
  );
};
