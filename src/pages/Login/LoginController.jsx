import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLoader } from "../../components/ArrowLoader";
import { dispatcher } from "../../service/FLCommonService";

const LoginController = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const GW_API_KEY = import.meta.env.VITE_GW_API_KEY;

  const getCookieValue = (name) => {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    return match ? decodeURIComponent(match[2]) : null;
  };

  useEffect(() => {
    const encodedCookie = getCookieValue("arwlgn");
    if (!encodedCookie) {
      setLoading(false);
      window.location.href = `https://api.gwcindia.in/v1/login?api_key=${GW_API_KEY}`;
      return;
    }

    try {
      const decoded = atob(encodedCookie);
      const parsed = JSON.parse(decoded);
      const accessToken = parsed?.data?.access_token;

      if (!accessToken) {
        console.error("Missing access token or API key in cookie");
        setLoading(false);
        setTimeout(() => {
          window.location.href = `https://api.gwcindia.in/v1/login?api_key=${GW_API_KEY}`;
        }, 1000);
      }

      sessionStorage.setItem("access_token", accessToken);

      const validateAndNavigate = async () => {
        try {
          const profileRes = await dispatcher({
            url: "profile",
            method: "get",
          });

          if (profileRes.status === "success") {
            sessionStorage.setItem("user", JSON.stringify(profileRes.data));
            navigate("/myapps");
          } else if (profileRes.status === "error") {
            console.error(profileRes.error_msg, 1);
            setLoading(false);
            setTimeout(() => {
              window.location.href = `https://api.gwcindia.in/v1/login?api_key=${GW_API_KEY}`;
            }, 1000);
          } else {
            console.error(
              "Access token mismatch or invalid profile response",
              1
            );
            setLoading(false);
            setTimeout(() => {
              window.location.href = `https://api.gwcindia.in/v1/login?api_key=${GW_API_KEY}`;
            }, 1000);
          }
        } catch (err) {
          console.error("Profile API error:", err);
          setLoading(false);
          setTimeout(() => {
            window.location.href = `https://api.gwcindia.in/v1/login?api_key=${GW_API_KEY}`;
          }, 1000);
        }
      };

      validateAndNavigate();
    } catch (error) {
      console.error("Failed to parse cookie:", error);
      setLoading(false);
      window.location.href = `https://api.gwcindia.in/v1/login?api_key=${GW_API_KEY}`;
    }
  }, [navigate, GW_API_KEY]);

  return loading && <ArrowLoader />;
};

export default LoginController;
