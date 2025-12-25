import axios from "axios";
import instance from "./axiosHeader";
const refreshToken = async () => {
  try {
    // Logic to refresh the token, for example, making a request to the server
    //backend api
    const response = await instance.post("refresh-token-endpoint", {
      refreshToken: localStorage.getItem("refreshToken"),
    });

    // Assuming the server responds with a new access token
    const newAccessToken = response.data.accessToken;

    // Update localStorage with the new access token
    localStorage.setItem("token", newAccessToken);

    // Return true to indicate a successful token refresh
    return true;
  } catch (error) {
    // Handle error, for example, redirect to the login page
    console.error("Error refreshing token: ", error);

    // Redirect to the login page or show an error message to the user
    // Return false to indicate a failed token refresh
    return false;
  }
};

export default refreshToken;
