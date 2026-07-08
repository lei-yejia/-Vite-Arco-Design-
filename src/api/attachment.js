import request from "@/utils/request";
// 上传⽂件 (FormData)
export function uploadFile(fileItem, type = "头像") {
  const formData = new FormData();
  formData.append("file", fileItem.file);
  formData.append("type", type); // 业务类型
  return request({
    url: "/api/rest/attachment",
    method: "post",
    data: formData,
  });
}