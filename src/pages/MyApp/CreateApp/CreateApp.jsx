import React from "react";
import { Col, Row, Typography, Form, Divider, Tooltip } from "antd";
import ArrowInput from "../../../components/ArrowInput";
import { ArrowButton } from "../../../components/ArrowButton";
import logo from "../../../assets/images/Key.png";
import { CopyOutlined, EyeInvisibleOutlined } from "@ant-design/icons";
import { ArrowAlert } from "../../../components/ArrowAlert";

const { Text, Title } = Typography;

const CreateApp = ({
  handleSubmit,
  form,
  showAppDetails,
  showApiSecret,
  setShowApiSecret,
  errorMsg,
  setErrorMsg,
}) => {
  return (
    <Row>
      <Col lg={4} md={2} xs={2}></Col>

      <Col lg={12} md={19} xs={20}>
        <Row>
          <Col xs={24} md={18} lg={24}>
            <Text type="secondary">
              Creating an app gives you an API_KEY and API_SECRET
            </Text>
          </Col>
        </Row>

        <Row style={{ marginBottom: 32 }}>
          <Col xs={24} md={18} lg={24}>
            <Title level={1} style={{ margin: 0 }}>
              Create a new app
            </Title>
          </Col>
        </Row>

        {errorMsg && (
          <ArrowAlert
            description={errorMsg}
            type="error"
            onClose={() => {
              setErrorMsg(null);
            }}
          />
        )}

        <Form layout="vertical" form={form} onFinish={handleSubmit}>
          <Row gutter={16}>
            <Col xs={24} md={14} lg={16}>
              <ArrowInput
                label="App Name"
                name="app_name"
                placeholder="Enter your app name"
                tooltip="App Name"
                rules={[
                  { required: true, message: "Please enter the app name" },
                ]}
              />

              <ArrowInput
                label="Redirect URL"
                name="app_ru"
                placeholder="https://example.com/redirect"
                tooltip="Url"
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
                label="Description"
                name="app_desc"
                placeholder="Brief description of your app"
                type="textarea"
                tooltip="Description"
                autoSize={{ minRows: 4 }}
                extra={
                  <>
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

            {/* Right Side - App Details */}
            <Col xs={24} md={8}>
              <div
                style={{
                  backgroundColor: "#f5f5f5",
                  padding: 16,
                  borderRadius: 4,
                  minHeight: 250,
                  width: 270,
                }}
              >
                <Divider />
                {showAppDetails ? (
                  <>
                    <ArrowInput
                      label="API Key"
                      name="clnt_apikey"
                      readOnly
                      suffix={
                        <CopyOutlined
                          onClick={() => {
                            const apiKey = form.getFieldValue("clnt_apikey");
                            if (apiKey) navigator.clipboard.writeText(apiKey);
                          }}
                        />
                      }
                    />
                    {!showApiSecret && (
                      <ArrowButton
                        label="Show API Secret"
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
                                  const apiSecret =
                                    form.getFieldValue("clnt_api_secret");
                                  if (apiSecret)
                                    navigator.clipboard.writeText(apiSecret);
                                }}
                              />
                            }
                          />
                        </Col>
                      </Row>
                    )}
                  </>
                ) : (
                  <Row justify="center" style={{ marginTop: 50 }}>
                    <img
                      src={logo}
                      alt="Key Icon"
                      style={{ width: 40, height: 40, marginRight: 12 }}
                    />
                    <Text type="secondary" style={{ fontSize: 14 }}>
                      No API Key Generated Yet.
                    </Text>
                  </Row>
                )}
              </div>
            </Col>
          </Row>
          <Row justify="center" style={{ marginTop: 10 }}>
            <ArrowButton
              label="Create"
              htmlType="submit"
              disabled={showAppDetails}
            />
          </Row>
        </Form>
      </Col>

      <Col lg={6} md={6} xs={2}></Col>
    </Row>
  );
};

export default CreateApp;
