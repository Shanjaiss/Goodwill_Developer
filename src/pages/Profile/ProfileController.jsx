import React, { useEffect, useState } from "react";
import { Form, message } from "antd";
import Profile from "./Profile";
import { ArrowLoader } from "../../components/ArrowLoader";
import { dispatcher } from "../../service/FLCommonService";

const ProfileController = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(true);

   useEffect(() => {
    const initProfile = async () => {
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

          if (response?.status === "success" &&
              Array.isArray(response.data) &&response.data.length > 0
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
          } finally {
            setLoading(false);
          }
        };

    initProfile();
  }, [form]);
  const handleUpdate = () => {
    form
      .validateFields()
      .then(async (values) => {
        try {
          const InTD = {
            primary_static_ip: values.primary_static_ip,
            secondary_static_ip: values.secondary_static_ip,
          };

          const response = await dispatcher({
            url: "developer/updatestaticip",
            method: "post",
            payload: InTD,
          });

          if (response?.status === "success") {
            message.success("Static IP updated successfully");
          } else {
            message.error(response?.error_msg || "Failed to update Static IP");
          }
        } catch (err) {
          console.error("Update failed:", err);
          message.error("Something went wrong. Please try again.");
        }
      })
      .catch((err) => {
        console.log("Validation Failed:", err);
      });
  };

  if (loading) return <ArrowLoader />;

  return <Profile form={form} handleUpdate={handleUpdate} />;
};

export default ProfileController;
