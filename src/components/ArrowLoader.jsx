import React from "react";
import { Spin } from "antd";
import "../assets/css/main.css";

export const ArrowLoader = () => {
  return (
    <div className="loader">
      <Spin className="custom-spin" />
    </div>
  );
};
