import { useState } from "react";
import { Form, Typography, Row, Col, Tag, Divider, Tooltip } from "antd";
import ArrowInput from "../../../components/ArrowInput";
import { ArrowButton } from "../../../components/ArrowButton";
import logo from "../../../assets/images/App-logo.png";
import "../../../assets/css/main.css";
import { EyeInvisibleOutlined, CopyOutlined } from "@ant-design/icons";
import { ArrowAlert } from "../../../components/ArrowAlert";

const { Title, Text } = Typography;

const EditApp = ({
  handleEditApp,
  form,
  data,
  setDeleteApp,
  setApiSecret,
  errorMsg,
  setErrorMsg,
}) => {
  const [showApiSecret, setShowApiSecret] = useState(false);

  return (
    <>
      <Row>
        <Col lg={4} md={3} xs={2}></Col>
        <Col lg={16} md={19} xs={20}>
          <div style={{ marginBottom: 24 }}>
            <Row justify="space-between" align="middle">
              <Col>
                <Row align="middle">
                  <Col>
                    <img
                      src={logo}
                      alt="App Icon"
                      style={{
                        width: 40,
                        height: 40,
                        marginRight: 12,
                        marginTop: 15,
                      }}
                    />
                  </Col>
                  <Col>
                    <Title level={2} style={{ marginBottom: 0 }}>
                      Goodwill
                    </Title>
                    <Text type="secondary">Created on {data.created_dt}</Text>
                  </Col>
                </Row>
              </Col>

              {/* Right: Tag */}
              <Col>
                <Tag color="green">Active</Tag>
              </Col>
            </Row>
          </div>
          <Divider />

          {errorMsg && (
            <ArrowAlert
              description={errorMsg}
              type="error"
              onClose={() => {
                setErrorMsg(null);
              }}
            />
          )}
          <Form form={form} layout="vertical" onFinish={handleEditApp}>
            <Row gutter={24}>
              {/* Main Form Section */}
              <Col xs={24} md={16} lg={12}>
                <ArrowInput
                  name="app_name"
                  label="App Name"
                  placeholder="Enter app name"
                  rules={[
                    { required: true, message: "Please enter the app name" },
                  ]}
                />

                <ArrowInput
                  name="app_ru"
                  label="Redirect URL"
                  placeholder="https://yourdomain.com/callback"
                  rules={[
                    {
                      required: true,
                      type: "url",
                      message: "Enter a valid URL",
                    },
                  ]}
                  extra={
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      The url to which a user will be redirected after the login
                      flow for Goodwill.
                    </Text>
                  }
                />

                <ArrowInput 
                    label="Primary Static IP"
                    name="primary_static_ip"
                    type="number"
                    placeholder="Enter Primary Static IP"
                    tooltip="Primary Static IP"
                    rules={[
                            { required: true, message: "Please enter the primary static IP" },
                          ]}
                  />
                
                  <ArrowInput 
                    label="Secondary Static IP (optional)"
                    name="secondary_static_ip"
                    type="number"
                    placeholder="Enter Secondary Static IP"
                    tooltip="Secondary Static IP"
                    rules={[
                      ({ getFieldValue }) => ({
                        validator(_, value) {
                          if (!value || getFieldValue("primary_static_ip") !== value) {
                            return Promise.resolve();
                          }
                          return Promise.reject(
                            new Error("Secondary IP cannot be the same as Primary IP")
                          );
                        },
                      }),
                    ]}
                  />

                <ArrowInput
                  name="app_status"
                  label="Status"
                  type="select"
                  placeholder="Select status"
                  options={[
                    { label: "Active", value: "A" },
                    { label: "Inactive", value: "I" },
                  ]}
                  rules={[
                    {
                      required: true,
                      type: "app_status",
                      message: "Select the Status",
                    },
                  ]}
                />

                <ArrowInput
                  name="app_desc"
                  label="Description"
                  type="textarea"
                  placeholder="App purpose or details"
                  extra={
                    <>
                      <Row>
                        <Col>
                          <Text type="secondary" style={{ fontSize: 11 }}>
                            Tell us something about your app
                          </Text>
                        </Col>
                      </Row>
                      <Row>
                        <Col>
                          <Text type="secondary" style={{ fontSize: 11 }}>
                            * fields are mandatory
                          </Text>
                        </Col>
                      </Row>
                    </>
                  }
                />
              </Col>

              {/* Sidebar Section */}
              <Col xs={24} md={8}>
                <div
                  style={{
                    backgroundColor: "#f5f5f5",
                    padding: 16,
                    borderRadius: 4,
                  }}
                >
                  <Divider />
                  <ArrowInput
                    label="API Key"
                    name="clnt_apikey"
                    readOnly
                    suffix={
                      <CopyOutlined
                        onClick={() => {
                          navigator.clipboard.writeText(data.clnt_apikey);
                        }}
                      />
                    }
                  />

                  {!showApiSecret && (
                    <ArrowButton
                      label="Show Api Secret"
                      className="apikey-button"
                      type="default"
                      onClick={() => setShowApiSecret(true)}
                    />
                  )}

                  {showApiSecret && (
                    <Row gutter={[16, 16]}>
                      <Col xs={24} md={12} lg={24}>
                        <ArrowInput
                          label={
                            <span
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: 10,
                              }}
                            >
                              API Secret
                              <Tooltip title="Hide">
                                <EyeInvisibleOutlined
                                  onClick={() => setShowApiSecret(false)}
                                  style={{
                                    cursor: "pointer",
                                    color: "#1890ff",
                                  }}
                                />
                              </Tooltip>
                            </span>
                          }
                          name="clnt_api_secret"
                          placeholder="Enter API Secret"
                          type="text"
                          readOnly
                          suffix={
                            <CopyOutlined
                              onClick={() => {
                                navigator.clipboard.writeText(
                                  data.clnt_api_secret
                                );
                              }}
                            />
                          }
                        />
                      </Col>
                    </Row>
                  )}

                  <ArrowButton
                    label="Re-generate API secret"
                    type="default"
                    onClick={() => setApiSecret(true)}
                  />

                  <Divider />

                  <ArrowButton
                    label="Delete the app"
                    type="default"
                    onClick={() => setDeleteApp(true)}
                  />
                </div>
              </Col>
            </Row>
            <Row justify="center" style={{ marginTop: 10 }}>
              <Col>
                <ArrowButton label="Update" htmlType="submit" />
              </Col>
            </Row>
          </Form>
        </Col>
        <Col lg={6} md={6} xs={2}></Col>
      </Row>
    </>
  );
};

export default EditApp;
