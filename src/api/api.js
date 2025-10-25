import axios from "axios";
// create an instance of axios and configure it as wished
const api = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 5000,
});
const token = "jddhsdd";
// request interceptor
api.interceptors.request.use(
  (config) => {
    config.headers["Authorization"] = "Bearer " + token;
    // must always need to be returned
    return config;
  },
  (err) => {
    // must always need to be returned
    return Promise.reject(err);
  }
);

// response interceptor
api.interceptors.response.use(
  (response) => {
    // must always need o be returned
    return response;
  },
  (err) => {
    // customizing the error message here
    if (err.response) {
      //if there is a reponse the server is onlne but err
      err.message = `Error from server : status: ${err.response.status} - message: ${err.response.statusText}`;
    }
    // must always need to be returned
    return Promise.reject(err);
  }
);

export default api;
