// import React from "react";
// import { Row, Col, Typography } from "antd";
// import { PhoneFilled, MailFilled } from "@ant-design/icons";
// import Logo from "../../assets/images/goodwill-logo.png";
// import { ArrowButton } from "../../components/ArrowButton";
// import "../../assets/css/main.css";

// const { Text, Link } = Typography;

// const Login = () => {
//   return (
//     <div className="login-container">
//       <Row justify="center">
//         <Col>
//           <img
//             className="login-logo"
//             src={Logo}
//             alt="Goodwill Logo"
//             onClick={() => window.open("https://gwcindia.in/", "_blank")}
//           />
//         </Col>
//       </Row>

//       <div>
//         <Row justify="center">
//           <Col>
//             <Text>
//               You can login to Developer Console using your Goodwill Account.
//             </Text>
//           </Col>
//         </Row>

//         <div className="login-button">
//           <Row justify="center">
//             <Col>
//               <ArrowButton label="LOGIN WITH GOODWILL" />
//             </Col>
//           </Row>
//         </div>

//         <div className="footer-container">
//           <Row justify="center" className="login-footerHeader">
//             <Col>
//               <Link
//                 href="https://ekyc.gwcindia.in/client/"
//                 target="_blank"
//                 className="signup-link custom-link"
//               >
//                 Don't have an account? Signup now!
//               </Link>
//             </Col>
//           </Row>

//           <div className="support-info">
//             <Row justify="center">
//               <Col>
//                 <Text style={{ whiteSpace: "nowrap" }}>
//                   <PhoneFilled /> 044 40205050 (IVR-4) |{" "}
//                   <Link
//                     href="mailto:apisupport@gwcindia.in"
//                     className="support-link custom-link"
//                   >
//                     <MailFilled style={{ color: "black" }} />{" "}
//                     apisupport@gwcindia.in
//                   </Link>
//                 </Text>
//               </Col>
//             </Row>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
