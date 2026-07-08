import request from "@/utils/request";
// 获取部⻔列表
export function getDeptAll() {
 return request({ 
    url: "/api/rest/dept/all", method: "get" 
    });
}