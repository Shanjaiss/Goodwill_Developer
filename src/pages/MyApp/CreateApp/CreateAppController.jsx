import React, { useEffect, useState } from "react";
import { dispatcher } from "../../../service/FLCommonService";
import { Form, message } from "antd";
import CreateApp from "./CreateApp";

const CreateAppController = () => {
  const [form] = Form.useForm();
  const [showAppDetails, setShowAppDetails] = useState(false);
  const [showApiSecret, setShowApiSecret] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");


    useEffect(() => {
    const fetchStaticIP = async () => {
      try {
        const userString = sessionStorage.getItem("user");

        if (userString) {
          const profileData = JSON.parse(userString);
          form.setFieldsValue({
            name: profileData.name,
            email: profileData.email,
            client_id: profileData.client_id,
          });

          const response = await dispatcher({
            url: "developer/getstaticip",
            method: "get",
          });

          if (
            response?.status === "success" &&
            Array.isArray(response.data) &&
            response.data.length > 0
          ) {
            for(const v_row of response.data){
            form.setFieldsValue({
              primary_static_ip: v_row.primary_static_ip,
              secondary_static_ip: v_row.secondary_static_ip,
            })
          }
          } else {
            message.error(response?.error_msg || "Failed to fetch Static IP");
          }
        }
      } catch (err) {
        console.error("Fetch failed:", err);
        message.error("Something went wrong while fetching Static IP");
      }
    };

    fetchStaticIP();
  }, [form]);

  const handleSubmit = () => {
    form
      .validateFields()
      .then(async (InTD) => {
        const response = await dispatcher({
          url: "developer/createapp",
          method: "post",
          payload: InTD,
        });

        if (response?.status === "success") {
          message.success("App created successfully");
          const { app_apikey, app_api_secret } = response.data;

          form.setFieldsValue({
            clnt_apikey: app_apikey,
            clnt_api_secret: app_api_secret,
          });

          setShowAppDetails(true);
          setShowApiSecret(false);
          setErrorMsg("");
        } else if (response?.status === "error") {
          setErrorMsg(response?.error_msg);
        } else {
          console.warn("API Error:", response);
        }
      })
      .catch((errorInfo) => {
        console.error("Validation Failed:", errorInfo);
      });
  };

  console.log(errorMsg);

  return (
    <CreateApp
      handleSubmit={handleSubmit}
      form={form}
      showAppDetails={showAppDetails}
      showApiSecret={showApiSecret}
      setShowApiSecret={setShowApiSecret}
      errorMsg={errorMsg}
      setErrorMsg={setErrorMsg}
    />
  );
};

export default CreateAppController;
