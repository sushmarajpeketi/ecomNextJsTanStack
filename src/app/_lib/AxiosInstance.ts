import axios from "axios";

const axiosapi = axios.create({
  baseURL: "http://localhost:3000/",

  withCredentials: true,
});

axiosapi.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
axiosapi.interceptors.response.use(
  function onFulfilled(response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },
  function onRejected(error) {
    if (error.response?.status === "401") {
      error.isAuthError = true;
    }
    return Promise.reject(error);
  }
);

export default axiosapi;
