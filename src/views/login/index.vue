<template>
  <div class="login-container">
    <div class="login-card">
      <h2 class="title">XX管理系统</h2>
      <a-form :model="form" layout="vertical">
        <a-form-item field="username" label="⽤户名">
          <a-input v-model="form.username" placeholder="请输⼊⽤户名" allow-clear>
            <template #prefix><icon-user /></template>
          </a-input>
        </a-form-item>
        <a-form-item field="password" label="密码">
          <a-input-password v-model="form.password" placeholder="请输⼊密码"allow-clear>
            <template #prefix><icon-lock /></template>
          </a-input-password>
        </a-form-item>
        <a-form-item field="remember-me">
          <a-checkbox v-model="form['remember-me']"> 记住我 </a-checkbox>
        </a-form-item>
        <a-button type="primary" long @click="handleLogin":loading="loading">登 录</a-button>
      </a-form>
    </div>
  </div>
</template>

<script>
  import { useSelfStore } from "@/store/self";
  import { mapActions } from "pinia";

  export default {
    data() {
        return { form: { username: "", password: "", "remember-me": false }, 
        loading: false };
    },
    methods: {
        ...mapActions(useSelfStore, ["loginAction"]),
        async handleLogin() {
            if (!this.form.username || !this.form.password) {
                return this.$message.warning("请输⼊完整信息");
            }
            this.loading = true;
            try {
                await this.loginAction(this.form);
                this.$message.success("登录成功");
                this.$router.push("/");
            } catch (error) {
            // 错误已拦截
            } finally {
                this.loading = false;
            }
        },
    },
};
</script>

<style scoped>
  .login-container {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f2f3f5;
  }
  .login-card {
    width: 360px;
    padding: 40px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  }
  .title {
    text-align: center;
    margin-bottom: 30px;
    color: #1d2129;
  }
</style>