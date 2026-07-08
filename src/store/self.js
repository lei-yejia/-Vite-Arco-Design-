import { defineStore } from "pinia";
import { login, logout } from "@/api/auth";
import { getSelfInfo } from "@/api/self";

export const useSelfStore = defineStore("self", {
    state: () => ({
        selfInfo: null, // 存储个⼈信息
    }),
    actions: {
        async loginAction(loginForm) {
            await login(loginForm);
            await this.fetchSelfInfo(); // 登录后⽴即获取信息
        },
        async fetchSelfInfo() {
            const res = await getSelfInfo();
            this.selfInfo = res;
        },
        async logoutAction() {
            await logout();
            this.selfInfo = null;
        },
    },
});