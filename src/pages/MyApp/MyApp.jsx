import React from "react";
import { Table, Typography, Row, Col, Empty } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ArrowButton } from "../../components/ArrowButton";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/EmptyData.png";

const { Title, Text } = Typography;

const MyApp = ({ columns, appData, emptyMsg, handleNavigate }) => {
  const navigate = useNavigate();

  return (
    <Row>
      <Col lg={4} md={3} xs={2}></Col>
      <Col lg={16} md={18} xs={20}>
        {appData.length === 0 ? (
          <Row
            justify="center"
            style={{
              marginTop: 40,
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              src={logo}
              alt="EmptyData Icon"
              style={{ width: 150, height: 150, marginLeft: 22 }}
            />
            <Text style={{ marginBottom: 10 }}>{emptyMsg}</Text>
            <ArrowButton
              label="Create new app"
              onClick={() => navigate("/create")}
            />
          </Row>
        ) : (
          <>
            <Row
              justify="space-between"
              align="middle"
              style={{ marginBottom: 24 }}
            >
              <Col>
                <Text type="secondary">You have {appData.length} app(s).</Text>
                <Title level={2} style={{ margin: 0 }}>
                  My apps
                </Title>
              </Col>
              <Col>
                <ArrowButton
                  label={
                    <>
                      <PlusOutlined style={{ marginRight: 6 }} />
                      Create new app
                    </>
                  }
                  onClick={() => navigate("/create")}
                />
              </Col>
            </Row>

            <Table
              dataSource={appData}
              columns={columns}
              pagination={false}
              rowKey="key"
              bordered
              scroll={{ x: "max-content" }}
              onRow={(record) => ({
                onClick: () => handleNavigate(record),
                style: { cursor: "pointer" },
              })}
            />
          </>
        )}
      </Col>
      <Col lg={6} md={6} xs={2}></Col>
    </Row>
  );
};

export default MyApp;
