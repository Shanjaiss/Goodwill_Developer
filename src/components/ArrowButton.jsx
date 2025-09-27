import React from "react";
import { Button } from "antd";

export const ArrowButton = ({
  label,
  onClick,
  type = "primary",
  danger = false,
  htmlType,
  className,
  disabled = false,
}) => {
  return (
    <Button
      type={type}
      danger={danger}
      onClick={onClick}
      htmlType={htmlType}
      className={className}
      disabled={disabled}
    >
      {label}
    </Button>
  );
};
