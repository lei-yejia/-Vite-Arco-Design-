import request from "@/utils/request";

export function getSelfInfo() {
    return request({ url: "/api/rest/self", method: "get" });
}