<template>
  <a-upload
    list-type="picture-card"
    :file-list="fileList"
    :limit="1"
    :custom-request="customUpload"
    :on-before-upload="beforeUpload"
    :on-before-remove="handleRemove"
    image-preview
  />
</template>

<script>
  import { uploadFile } from "@/api/attachment";

  export default {
    props: {
        modelValue: { type: String, default: "" },
    },
    emits: ["update:modelValue"],
    data() {
        return {
            fileList: [],
        };
    },
    watch: {
 // 监听 ID 变化，⽣成回显⽤的 fileList
        modelValue: {
            immediate: true,
            handler(val) {
                if (val) {
                    this.fileList = [
                        {
                            uid: val,
                            name: "avatar",
                            // 拼接图⽚预览地址
                            url: `/api/rest/attachment/${val}`,
                            status: "done",
                        },
                    ];
                } else {
                    this.fileList = [];
                }
            },
        },
    },
    methods: {
        beforeUpload(file) {
            if (!file.type.includes("image")) {
                this.$message.error("请上传图⽚⽂件");
                return false;
            }
            return true;
        },

        async customUpload(option) {
            const { fileItem, onSuccess, onError } = option;
            try {
                const res = await uploadFile(fileItem);
                // res.id 是后端返回的附件 ID
                onSuccess(res);
                // 关键：触发事件，将 ID 传回⽗组件
                this.$emit("update:modelValue", res.id);
            } catch (err) {
                onError(err);
            }
        },

        // 3. 删除图⽚
        handleRemove() {
            this.fileList = [];
            this.$emit("update:modelValue", "");
        },
    },
  };
</script>