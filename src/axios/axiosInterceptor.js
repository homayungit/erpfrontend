import axios from "axios";
import instance from "./axiosHeader";
import refreshToken from "./refreshToken";

// Add a response interceptor
instance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // If the request returns a 401 error (unauthorized)
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Attempt to refresh the token
      const tokenRefreshed = await refreshToken();

      // If the token refresh was successful, retry the original request with the new token
      if (tokenRefreshed) {
        originalRequest.headers[
          "Authorization"
        ] = `Bearer ${localStorage.getItem("token")}`;
        return instance(originalRequest);
      }

      // Handle the case where token refresh failed, for example, redirect to login page
      // Or you can handle it based on your application requirements
      // Redirect to the login page or show an error message to the user
    }

    // Handle other types of errors according to your application's needs
    return Promise.reject(error);
  }
);
