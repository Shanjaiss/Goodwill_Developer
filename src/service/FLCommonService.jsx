import axios from "axios";

const baseurl = atob(import.meta.env.VITE_GW_API_URL);
const apiKey = import.meta.env.VITE_GW_API_KEY;

console.log(baseurl)
console.log(apiKey)

export const dispatcher = async ({
  url,
  method = "get",
  payload = null,
  params = null,
}) => {
  const token = sessionStorage.getItem("access_token") || null;
  if (!token) {
    console.error("No access token ");
    return null;
  }

  console.log(token)

  const config = {
    method: method.toUpperCase(),
    url: `${baseurl}/v2/${url}`,
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      Authorization: `Bearer ${token}`,
    },
    params: params || undefined,
    data: payload || undefined,
  };

  try {
    const response = await axios(config);

    if (response && response.data) {
      return response.data;
    } else {
      console.error("Unexpected response format:", response);
      return null;
    }
  } catch (error) {
    if (error.response) {
      console.error("Dispatcher Error:", error.response.data);
      return error.response.data;
    } else {
      console.error("Dispatcher Error (no response):", error.message);
      return null;
    }
  }
};
