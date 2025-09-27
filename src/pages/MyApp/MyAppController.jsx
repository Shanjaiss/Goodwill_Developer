import React, { useEffect, useState } from "react";
import MyApp from "./MyApp";
import { Tag, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { ArrowLoader } from "../../components/ArrowLoader";
import { dispatcher } from "../../service/FLCommonService";

const { Text } = Typography;

const MyAppController = () => {
  const navigate = useNavigate();
  const [appData, setAppData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [emptyMsg, setEmptyMsg] = useState("");

  const handleNavigate = (record) => {
    navigate(`/edit`, { state: record });
  };

  const columns = [
    {
      title: "Status",
      dataIndex: "app_status",
      key: "app_status",
      render: (status) => (
        <Tag color={status === "A" ? "green" : "red"}>
          {status === "A" ? "Active" : "Inactive"}
        </Tag>
      ),
    },
    {
      title: "Name",
      dataIndex: "app_name",
      key: "app_name",
      render: (text, record) => (
        <div>
          <Text>{text}</Text>
          <br />
          <Text type="secondary">{record.type}</Text>
        </div>
      ),
    },
    {
      title: "API Key",
      dataIndex: "clnt_apikey",
      key: "clnt_apikey",
      render: (key) => (
        <Text code copyable={{ text: key }}>
          {key}
        </Text>
      ),
    },
    {
      title: "API Secret",
      dataIndex: "clnt_api_secret",
      key: "clnt_api_secret",
      render: (text) => (
        <Text code copyable={{ text }}>
          {"••••••••••••"}
        </Text>
      ),
    },
  ];

  useEffect(() => {
    const fetchApps = async () => {
      const res = await dispatcher({ url: "developer/getapps", method: "get" });

      if (res?.status === "success") {
        // setAppData(res.data || []);
          const appsWithKeys = (res.data || []).map((item, index) => ({
        ...item,
        key: item.id || index, 
      }));
      setAppData(appsWithKeys);
      } else {
        setEmptyMsg(res?.error_msg || "No records found");
        setAppData([]);
      }

      setIsLoading(false);
    };

    fetchApps();
  }, []);

  return isLoading ? (
    <ArrowLoader />
  ) : (
    <MyApp
      columns={columns}
      appData={appData}
      emptyMsg={emptyMsg}
      handleNavigate={handleNavigate}
    />
  );
};

export default MyAppController;
