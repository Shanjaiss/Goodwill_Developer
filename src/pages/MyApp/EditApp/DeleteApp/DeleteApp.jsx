import React from "react";
import { Button, Typography, Modal } from "antd";
import "../../../../assets/css/main.css";
import { MinusCircleFilled } from "@ant-design/icons";

export const DeleteApp = ({ visible, onClose, handleDelete, loading }) => {
  return (
    <Modal
      title={
        <div className="generateModal-header">
          <Typography.Text className="generateModal-title">
            <MinusCircleFilled style={{ marginRight: 5, color: "#ffffff" }} />
            DELETE APP
          </Typography.Text>
        </div>
      }
      open={visible}
      onCancel={onClose}
      footer={
        <div className="generateModal-footer">
          <Button type="primary" onClick={handleDelete} loading={loading}>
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
        Are you sure you want to delete this app?
      </Typography.Text>
    </Modal>
  );
};
