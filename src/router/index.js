import { createRouter, createWebHistory } from "vue-router";
import Login from "@/views/login/index.vue";
import Layout from "@/views/layout/index.vue";
import Dashboard from "@/views/dashboard/index.vue";
import UserManage from "@/views/system/user/index.vue";
import DeptManage from "@/views/system/dept/index.vue";
import RoleManage from "@/views/system/role/index.vue";

const routes = [
  { path: "/login", component: Login },
  {
    path: "/",
    component: Layout,
    redirect: "/dashboard",
    children: [
        { path: "dashboard", component: Dashboard },
        { path: "system/user", component: UserManage },
        { path: "system/dept", component: DeptManage },
        { path: "system/role", component: RoleManage },
    ],
  },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;