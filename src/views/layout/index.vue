<template>
  <a-layout class="app-layout">
    <a-layout-sider :width="220" collapsible breakpoint="xl">
      <div class="logo">XX 管理系统</div>
      <a-menu :default-selected-keys="['dashboard']" @menu-item-click="handleMenuClick">
        <a-menu-item key="dashboard">
          <template #icon><icon-dashboard /></template>仪表盘
        </a-menu-item>
        <a-sub-menu key="system">
            <template #icon><icon-settings /></template>
            <template #title>系统管理</template>
            <a-menu-item key="system/user">⽤户管理</a-menu-item>
            <a-menu-item key="system/dept">部⻔管理</a-menu-item>
            <a-menu-item key="system/role">⻆⾊管理</a-menu-item>
        </a-sub-menu>
    </a-menu>
</a-layout-sider>
<a-layout>
    <a-layout-header class="app-header">
        <div class="header-left"></div>
        <div class="header-right">
            <template v-if="selfInfo">
              <a-avatar :size="32" style="background-color: #3370ff">
                <img v-if="selfInfo.avatar" :src="'/api/rest/attachement/' +
                selfInfo.avatar" alt="" />
                <span v-else>{{ selfInfo.username?.[0] }}</span>
              </a-avatar>
              <span style="margin: 0 10px">{{ selfInfo.name }}</span>
              <a-button type="text" status="danger" size="small" 
              @click="handleLogout">退出</a-button>
            </template>
        </div>
    </a-layout-header>
    <a-layout-content class="app-content">
        <router-view />
    </a-layout-content>
    <a-layout-footer>Design By 2023030102013-雷烨佳</a-layout-footer>
   </a-layout>
  </a-layout>
</template>
<script>
  import { useSelfStore } from '@/store/self';
  import { mapState, mapActions } from 'pinia';

  export default {
    computed: {
      ...mapState(useSelfStore, ['selfInfo']) // 映射 selfInfo
    },
    methods: {
      ...mapActions(useSelfStore, ['logoutAction', 'fetchSelfInfo']),
      async handleLogout() {
        await this.logoutAction();
        this.$router.push('/login');
        this.$message.success('已退出');
      },
      handleMenuClick(key) {
          if (key === "dashboard") this.$router.push("/dashboard");
          else if (key === "system/user") this.$router.push("/system/user");
          else if (key === "system/dept") this.$router.push("/system/dept");
          else if (key === "system/role") this.$router.push("/system/role");
      },
    },
    mounted() {
      if (!this.selfInfo) {
        this.fetchSelfInfo();
      }
    }
};
</script>

<style scoped>
  .app-layout {
    height: 100vh;
  }
  .logo {
    height: 32px;
    background: rgba(255, 255, 255, 0.2);
    margin: 16px;
    text-align: center;
    line-height: 32px;
  }
  .app-header {
    background: #fff;
    border-bottom: 1px solid #e5e6eb;
    height: 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
  }
  .app-content {
    padding: 20px;
    background: #f2f3f5;
  }
</style>