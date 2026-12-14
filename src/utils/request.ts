import axios from "axios";

function createClient(baseURL:string) {
  // 创建axios实例
  const instance = axios.create({
    baseURL,
    timeout: 10000,
  });

  // 请求拦截器
  instance.interceptors.request.use(
    (config) => {
      // 在发送请求之前做些什么
      // 比如添加token
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `${token}`;
      }

      return config;
    },
    (error) => {
      // 对请求错误做些什么
      return Promise.reject(error);
    },
  );

  // 响应拦截器
  instance.interceptors.response.use(
    (response) => {
      // 如果相应成功，将直接返回data，否者直接通过promise.reject抛出错误让调用者通过try catch捕获
      if (response.status == 200) {
        return response.data;
      } else {
        return Promise.reject("请求失败");
      }
    },
    (error) => {
      // 对响应错误做点什么
      return Promise.reject(error.response?.data?.message || "请求失败");
    },
  );
  return instance;
}

export const request = createClient('/api');
export const realRequest = createClient("/gold");

