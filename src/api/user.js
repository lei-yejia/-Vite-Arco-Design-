import request from "@/utils/request";

// 新建⽤户
export function createUser(data) {
 return request({ 
    url: "/api/rest/user/", method: "post", data 
    });
}
// 更新⽤户
export function updateUser(id, data) {
 return request({ 
    url: `/api/rest/user/${id}`, method: "patch", data
    });
}
export function getUserList(params) {
 return request({ 
    url: "/api/rest/user", 
    method: "get", 
    params 
    });
}
export function toggleUser(id) {
 return request({
 url: `/api/rest/user/${id}/toggle`,
 method: "patch",
 });
}
// 重置密码 (需要传 password 和 passwordRepeat)
export function resetUserPassword(id, data) {
 return request({
 url: `/api/rest/user/${id}/update-password`,
 method: "patch",
 data,
 });
}