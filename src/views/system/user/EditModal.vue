<template>
  <a-modal v-model:visible="visible" :title="title" @cancel="handleCancel"
:on-before-ok="handleSubmit" unmount-on-close>
    <a-form :model="form" ref="formRef">
      <a-form-item field="username" label="⽤户名" :rules="[{ required: true,
message: '必填' }]">
        <a-input v-model="form.username" placeholder="请输⼊⽤户名" />
      </a-form-item>
      <a-form-item field="name" label="姓名" :rules="[{ required: true,
message: '必填' }]">
        <a-input v-model="form.name" placeholder="请输⼊姓名" />
      </a-form-item>

      <!-- 密码框，新增⽤户时需要填写 -->
      <a-form-item
        v-if="!isEdit"
        field="password"
        label="密码"
        :rules="[
            { required: true, message: '必填' },
            { minLength: 6, message: '密码⾄少6位' },
        ]"
      >
        <a-input-password v-model="form.password" placeholder="请输⼊密码" />
      </a-form-item>
      <a-form-item field="phone" label="⼿机号" :rules="[{ required: true,
message: '必填' }]">
        <a-input v-model="form.phone" placeholder="请输⼊⼿机号" />
      </a-form-item>
      <a-form-item field="email" label="邮箱" :rules="[{ required: true,
message: '必填' }]">
        <a-input v-model="form.email" placeholder="请输⼊邮箱" />
      </a-form-item>
      <a-form-item field="deptId" label="部⻔" :rules="[{ required: true,
message: '必填' }]">
        <a-select v-model="form.deptId" :options="deptList" :field-names="{
value: 'id', label: 'name' }" placeholder="请选择部⻔" />
      </a-form-item>
      <a-form-item field="roleId" label="⻆⾊" :rules="[{ required: true,
message: '必填' }]">
        <a-select v-model="form.roleId" :options="roleList" :field-names="{
value: 'id', label: 'name' }" placeholder="请选择⻆⾊" />
      </a-form-item>
    </a-form>
    <a-form :model="form" ref="formRef">
 <!-- 原有表单项保持不变 -->
 ...
 <!-- 新增：头像上传 -->
 <a-form-item label="⽤户头像">
 <avatar-upload v-model="form.avatar"></avatar-upload>
 </a-form-item>
</a-form>
  </a-modal>
</template>

<script>
import { updateUser, createUser } from "@/api/user";
import { getDeptAll } from "@/api/dept";
import { getRoleAll } from "@/api/role";
import AvatarUpload from "@/components/AvatarUpload.vue";

export default {
  components: { AvatarUpload },
  emits: ["refresh"],
  data() {
    return {
        visible: false,
        userId: null,
        isEdit: false, 
        deptList: [],
        roleList: [],
        form: {
            username: "",
            name: "",
            password: "",
            deptId: "",
            roleId: null,
            phone: "",
            email: "",
            avatar: ''
        },
    };
},
computed: {
  title() {
    return this.isEdit ? "编辑⽤户" : "新增⽤户";
  },
},
methods: {
    open(record) {
        if (record) {
            this.isEdit = true;
            this.userId = record.id;
            this.form.username = record.username;
            this.form.name = record.name;
            this.form.phone = record.phone;
            this.form.email = record.email;
            this.form.deptId = record.dept.id;
            this.form.roleId = record.role.id;
            this.form.avatar = record.avatar;
        } else {
            this.isEdit = false;
            this.userId = null;
            this.form.username = "";
            this.form.name = "";
            this.form.password = "";
            this.form.phone = "";
            this.form.email = "";
            this.form.deptId = "";
            this.form.roleId = null;
            this.form.avatar = "";
        }
        this.visible = true;
    },
    handleCancel() {
        this.visible = false;
    },
    async handleSubmit() {
        const errors = await this.$refs.formRef.validate();
        if (errors) return false;
        try {
            if (this.isEdit) {
                await updateUser(this.userId, this.form);
                this.$message.success("更新成功");
            } else {
                await createUser(this.form);
                this.$message.success("新增成功");
            }
            this.$emit("refresh");
            return true;
        } catch (err) {
            return false;
        }
    },
},
async mounted() {
    this.deptList = await getDeptAll();
    this.roleList = await getRoleAll();
},
};
</script>