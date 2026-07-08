import request from "@/utils/request";
// 登录 (FormData)
export function login(data) {
    console.log(data);
    const formData = new FormData();
    formData.append("username", data.username);
    formData.append("password", data.password);
    formData.append("remember-me", data["remember-me"]);
    return request({ url: "/api/rest/user/login", method: "post", data:
  formData });
}
// 登出
export function logout() {
    return request({ url: "/api/rest/user/logout", method: "post" });
}