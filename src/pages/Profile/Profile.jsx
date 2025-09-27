import React from "react";
import {
  Row,
  Col,
  Form,
  Typography,
  Button,
  Input,
  Table,
  Switch,
  Popconfirm,
} from "antd";
import ArrowInput from "../../components/ArrowInput";

const { Title } = Typography;

const Profile = ({ form,handleUpdate }) => {
  return (
    <Row>
      <Col lg={4} md={3} xs={2}></Col>
      <Col lg={12} md={18} xs={20}>
        <Row>
          <Col>
            <Title level={3}>Profile</Title>
          </Col>
        </Row>
        <Form layout="vertical" form={form}>
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12} lg={12}>
              <ArrowInput
                label="Name"
                name="name"
                tooltip="Name"
                type="text"
                readOnly
              />
            </Col>
            <Col xs={24} md={12} lg={12}>
              <ArrowInput
                label="E-mail"
                name="email"
                tooltip="Email"
                readOnly
              />
            </Col>
          </Row>
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12} lg={12}>
              <ArrowInput
                label="Client ID"
                name="client_id"
                tooltip="Client ID"
                readOnly
              />
            </Col>
          </Row>
       

        {/* Static IP Section */}
        <Row align="middle" justify="space-between" style={{ marginTop: 24 }}>
          <Col>
            <Title level={3}>Static IP</Title>
          </Col>
        </Row>

        {/* Input + Add button */}
        <Row gutter={[16,16]} style={{ marginBottom: 16 }}>
           <Col xs={24} md={12} lg={10}>
            <ArrowInput
              name="primary_static_ip"
              label="Primary Static IP"
              type="number"
              tooltip="Primary Static IP"
              placeholder="Enter Primary Static IP"
              rules={[
                  { required: true, message: "Please enter the primary static IP" },
                ]}
            />
          </Col>
          <Col xs={24} md={12} lg={10}>
            <ArrowInput
              name="secondary_static_ip"
              label="Secondary Static IP(optional)"
              type="number"
              tooltip="Secondary Static IP"
              placeholder="Enter Secondary Static IP"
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
          </Col >
          <Col xs={24} md={12} lg={4} style={{marginTop : 30}}>
            <Button type="primary" onClick={() => handleUpdate()}>
                   Update
            </Button>
          </Col>
        </Row>
         </Form>
      </Col>
      <Col lg={6} md={3} xs={2}></Col>
    </Row>
  );
};

export default Profile;
