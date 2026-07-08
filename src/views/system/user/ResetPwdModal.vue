<template>
  <a-modal v-model:visible="visible" title="重置⽤户密码"@cancel="handleCancel" :on-before-ok="handleSubmit">
    <a-form :model="form" ref="formRef">
      <a-form-item
      field="password"
      label="新密码"
      :rules="[
        { required: true, message: '请输⼊新密码' },
        { minLength: 6, message: '密码⾄少6位' },
       ]"
      >
       <a-input-password v-model="form.password" placeholder="请输⼊新密码"/>
      </a-form-item>
      <a-form-item field="passwordRepeat" label="确认密码" :rules="[{
        required: true, message: '请输⼊新密码' }, { validator: validatePassCheck }]">
        <a-input-password v-model="form.passwordRepeat" placeholder="请再次输⼊密码" />
      </a-form-item>
    </a-form>
 </a-modal>
</template>
<script>
  import { resetUserPassword } from "@/api/user";
  export default {
    data() {
        return {
            visible: false,
            userId: null,
            form: {
                password: "",
                passwordRepeat: "",
            },
        };
    },
    methods: {
        validatePassCheck(value, callback) {
            if (value !== this.form.password) {
                callback("两次密码不⼀致");
            } else {
                callback();
            }
        },
        open(id) {
            this.userId = id;
            this.visible = true;
            this.form.password = "";
            this.form.passwordRepeat = "";
        },
        handleCancel() {
            this.visible = false;
        },

        async handleSubmit() {
            const errors = await this.$refs.formRef.validate();
            if (errors) return false;
            try {
                await resetUserPassword(this.userId, this.form);
                this.$message.success("密码重置成功");
                return true;
            } catch (err) {
                return false;
            }
        },
    },
  };
</script>