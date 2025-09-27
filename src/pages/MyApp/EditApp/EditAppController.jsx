import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Form, message } from "antd";
import { dispatcher } from "../../../service/FLCommonService";
import EditApp from "./EditApp";
import { DeleteApp } from "./DeleteApp/DeleteApp";
import { RegenerateApiSecret } from "./RegenerateApiSecret/RegenerateApiSecret";
import DeleteAppController from "./DeleteApp/DeleteAppController";
import RegenerateApiSecretController from "./RegenerateApiSecret/RegenerateApiSecretController";

const EditAppController = () => {
  const [form] = Form.useForm();
  const location = useLocation();

  const [deleteApp, setDeleteApp] = useState(false);
  const [apiSecret, setApiSecret] = useState(false);
  const [appData, setAppData] = useState({});
  const [errorMsg, setErrorMsg] = useState("");

//   useEffect(() => {
//   const initData = async () => {
//     try {
//       if (location.state) {
//         const initialData = { ...location.state };
//         setAppData(initialData);
//         form.setFieldsValue(initialData);
//       }

//       const userString = sessionStorage.getItem("user");

//       if (userString) {
//         const profileData = JSON.parse(userString);

//         // Pre-fill user fields
//         form.setFieldsValue({
//           name: profileData.name,
//           email: profileData.email,
//           client_id: profileData.client_id,
//         });

//         // Fetch static IPs
//         const response = await dispatcher({
//           url: "developer/getstaticip",
//           method: "get",
//         });

//        if ( response?.status === "success" &&
//             Array.isArray(response.data) &&
//             response.data.length > 0
//                 ) {
//                   for(const v_row of response.data){
//                   form.setFieldsValue({
//                     primary_static_ip: v_row.primary_static_ip,
//                     secondary_static_ip: v_row.secondary_static_ip,
//                   })
//                 }
//                 } else {
//                   message.error(response?.error_msg || "Failed to fetch Static IP");
//                 }
//               }
//             } catch (err) {
//               console.error("Fetch failed:", err);
//               message.error("Something went wrong while fetching Static IP");
//             }
//           };
      

//   initData();
// }, [location.state, form]);

useEffect(() => {
  const initData = async () => {
    try {
      // If page was navigated with initial data, set it first
      if (location.state) {
        const initialData = { ...location.state };
        setAppData(initialData);
        form.setFieldsValue(initialData);
      }

      const userString = sessionStorage.getItem("user");

      if (userString) {
        const profileData = JSON.parse(userString);

        // Pre-fill user profile fields
        form.setFieldsValue({
          name: profileData.name,
          email: profileData.email,
          client_id: profileData.client_id,
        });

        // 👉 Check if primary_static_ip is already present
        const currentPrimary = form.getFieldValue("primary_static_ip");

        if (!currentPrimary) {
          // Fetch static IPs only if primary is empty
          const response = await dispatcher({
            url: "developer/getstaticip",
            method: "get",
          });

          if (
            response?.status === "success" &&
            Array.isArray(response.data) &&
            response.data.length > 0
          ) {
            const ipData = response.data[0];
            form.setFieldsValue({
              primary_static_ip: ipData.primary_static_ip,
              secondary_static_ip: ipData.secondary_static_ip,
            });
          } else {
            message.error(response?.error_msg || "Failed to fetch Static IP");
          }
        }
      }
    } catch (err) {
      console.error("Fetch failed:", err);
      message.error("Something went wrong while fetching Static IP");
    }
  };

  initData();
}, [location.state, form]);

  const handleEditApp = async (values) => {
    const payload = {
      app_id: appData.app_id,
      app_name: values.app_name,
      app_desc: values.app_desc,
      app_ru: values.app_ru,
      app_status: values.app_status,
      primary_static_ip: values.primary_static_ip,
      secondary_static_ip: values.secondary_static_ip,
    };

    const response = await dispatcher({
      url: "developer/editapp",
      method: "post",
      payload,
    });

    if (response?.status === "success") {
      message.success(response.data?.message || "App updated successfully");
    } else if (response?.status === "error") {
      setErrorMsg(response.error_msg);
    } else {
      console.error("Failed to update app");
    }
  };

  return (
    <>
      <EditApp
        handleEditApp={handleEditApp}
        form={form}
        data={appData}
        setDeleteApp={setDeleteApp}
        setApiSecret={setApiSecret}
        errorMsg={errorMsg}
        setErrorMsg={setErrorMsg}
      />

      <DeleteAppController
        visible={deleteApp}
        onClose={() => setDeleteApp(false)}
        app_id={appData.app_id}
      />

      <RegenerateApiSecretController
        visible={apiSecret}
        onClose={() => setApiSecret(false)}
        app_id={appData.app_id}
        onSuccess={(responseData) => {
          form.setFieldsValue({
            clnt_api_secret: responseData.app_api_secret,
          });

          setAppData((prev) => ({
            ...prev,
            clnt_api_secret: responseData.app_api_secret,
          }));
        }}
      />
    </>
  );
};

export default EditAppController;
