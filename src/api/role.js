import request from "@/utils/request";
// 获取⻆⾊列表
export function getRoleAll() {
 return request({ 
    url: "/api/rest/role/all", method: "get" 
    });
}