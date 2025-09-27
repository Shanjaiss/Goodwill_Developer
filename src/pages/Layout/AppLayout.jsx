// AppLayout.jsx
import React from "react";
import {
  Layout,
  Row,
  Col,
  Menu,
  Typography,
  Dropdown,
  Button,
  Avatar,
} from "antd";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Logo from "../../assets/images/goodwill-logo.png";
import "../../assets/css/main.css";

const { Header, Content, Footer } = Layout;
const { Text, Link } = Typography;

export const AppLayout = ({
  navMenuItems,
  handleMenuClick,
  profileMenuItems,
  user,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Layout style={{ backgroundColor: "#fff", minHeight: "100vh" }}>
      <Header className="header">
        <Row justify="space-between" align="middle" className="pagetop">
          <Col>
            <img
              src={Logo}
              alt="Logo"
              className="logo"
              onClick={() => navigate("/myapps")}
            />
          </Col>

          <Col xs={8} md={16} lg={11} xl={9}>
            <Row
              align="middle"
              gutter={[16, 16]}
              style={{ flexWrap: "nowrap", justifyContent: "end" }}
            >
              <Col flex="auto" xl={18}>
                <div style={{ whiteSpace: "nowrap" }}>
                  <Menu
                    mode="horizontal"
                    theme="light"
                    className="navbar"
                    selectedKeys={[location.pathname]}
                    onClick={handleMenuClick}
                    items={navMenuItems.map((item) => ({
                      key: item.path,
                      label: item.label,
                    }))}
                  />
                </div>
              </Col>

              <Col>
                <Dropdown menu={{ items: profileMenuItems }}>
                  <Button
                    className="profileButton"
                    type="text"
                    icon={
                      <Avatar
                        size="large"
                        shape="circle"
                        style={{
                          backgroundColor: "#0e4194",
                          verticalAlign: "middle",
                          marginTop: -10,
                          fontSize: 20,
                        }}
                      >
                        {user?.name?.charAt(0)?.toUpperCase() || ""}
                      </Avatar>
                    }
                  />
                </Dropdown>
              </Col>
            </Row>
          </Col>
        </Row>
      </Header>

      {/* Main Content */}
      <Content className="content">
        <Outlet />
      </Content>

      {/* Footer */}

      <Footer style={{ backgroundColor: "#ffff" }}>
        <Row className="footer-parah">
          <Col xs={24} md={20} lg={18}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Goodwill Wealth Management Pvt Ltd | MCX : 11095 | SEBI Regn. No :
              INZ000177036 MSEI : 11240 | NSE : 90097 | BSE : 6648 Clearing Code
              | NSE : M52003 | BSE : 6648 CDSL DP | DP ID : 12084200 | SEBI
              Regn. No : IN - DP - CDSL - 309 - 2017 Research Analyst | SEBI
              Regn. No : INH200005179 Mutual Funds | ARN : 182218
            </Text>
          </Col>
        </Row>
        <Row className="footer-parah">
          <Col xs={24} md={20} lg={18}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              <span style={{ color: "black", fontSize: 13, fontWeight: "400" }}>
                Proprietary Trading Disclosure:
              </span>{" "}
              In terms of provisions of the Rules, Bye-Laws and Business Rules
              of the Exchange and with reference to circular MCX/T&S/147/2016
              dated May 17, 2016 regarding Disclosure of Proprietary Account
              Trading by broker to client.,Pursuant to SEBI Circular Number
              SEBI/MRD/SEC/Cir-42/2003 dated November 19, 2003 &
              SEBI/HO/CDMRD/DMP/CIR/P/2016/49 dated April 25, 2016 GOODWILL
              WEALTH MANAGEMENT PVT LTD. Discloses to its clients about its
              policies on proprietary trades.
            </Text>
          </Col>
        </Row>
        <Row className="footer-parah">
          <Col xs={24} md={20} lg={13}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              © {new Date().getFullYear()} Goodwill. All rights Reserved
            </Text>
          </Col>
          <Col xs={24} md={20} lg={5}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Developed by{" "}
              <Link
                href="https://www.finfolab.com/"
                target="_blank"
                style={{ fontSize: 12 }}
              >
                FinfoLab Technologies
              </Link>
            </Text>
          </Col>
        </Row>
      </Footer>
    </Layout>
  );
};
