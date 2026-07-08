import axios from "axios";
import { Message } from "@arco-design/web-vue";
const request = axios.create({
    baseURL: "",
    timeout: 10000,
    withCredentials: true, // 允许携带 Cookie (JSESSIONID)
});
request.interceptors.response.use(
    (response) => {
        console.error("完整信息：", response);
        return response.data; // 直接返回数据部分
    },
    (error) => {
        console.error(error);
        const status = error.response?.status;
        const data = error.response?.data;
        if (status === 401) {
            if (window.location.href.endsWith("/login")) {
                Message.error(data.message || "登录失败");
            } else {
                Message.error("登录状态失效，请重新登录");
                window.location.href = "/login";
            }
        } else if (status === 403) {
            Message.error("⽆权访问");
        } else {
            Message.error(data.message || "请求失败");
        }
        return Promise.reject(error);
    },
);

export default request;