<template>
  <div class="page-container">
    <!-- 搜索栏 -->
    <a-row :gutter="16" style="margin-bottom: 20px">
      <a-col :span="5">
        <a-input v-model="query.username" placeholder="⽤户名/学号" allow-clear />
      </a-col>
      <a-col :span="5">
        <a-input v-model="query.name" placeholder="姓名" allow-clear />
      </a-col>
      <a-col :span="5">
        <a-select v-model="query.enableState" placeholder="状态" allow-clear>
          <a-option value="启⽤">启⽤</a-option>
          <a-option value="停⽤">停⽤</a-option>
        </a-select>
      </a-col>
      <a-col :span="5" style="display: flex; align-items: center; gap: 12px;">
        <a-button type="primary" @click="handleSearch">查询</a-button>
        <a-button @click="handleReset">重置</a-button>
        <a-button type="primary" status="success" @click="$refs.editModal.open()">新增</a-button>
      </a-col>
    </a-row>

    <!-- 表格占位 -->
    <div>
        <a-table :data="tableData" :columns="columns" :loading="loading" :pagination="pagination" @page-change="onPageChange">
            <template #updateAtColumn="{ record }"> {{dayjs(record.updateAt).format("YYYY-MM-DD HH:mm:ss") }} 
            </template>
            <template #actionColumn="{ record }">
              <!-- 编辑⽤户：点击直接打开弹窗 -->
               <a-button type="text" size="small" @click="$refs.editModal.open(record)">编辑</a-button>
              <a-button type="text" status="danger" size="small"
              @click="handleResetPwd(record)"> 重置密码 </a-button>
              <a-popconfirm :content="`确定要${record.enableState === '启用' ? '停用' :'启用'} 吗？`" @ok="handleToggle(record)">
                <a-button :status="record.enableState === '启用' ? 'warning' :
                'success'">{{ record.enableState === "启用" ? "停用" : "启用" }} </a-button>
                </a-popconfirm>
              </template>
        </a-table>
        <edit-modal ref="editModal" @refresh="fetchData" />
        <reset-pwd-modal ref="resetPwdModal" />
    </div>
  </div>
</template>



<script>
  import { getUserList, toggleUser } from "@/api/user";
  import dayjs from "dayjs";
  import ResetPwdModal from "./ResetPwdModal.vue";
  import EditModal from "./EditModal.vue";
  
  export default {
    components: { ResetPwdModal , EditModal},
    data() {
        return {
            query: { username: "", name: "", enableState: "" },
            tableData: [],
            loading: false,
            columns: [
                { title: "⽤户名", dataIndex: "username" },
                { title: "姓名", dataIndex: "name" },
               { title: "部⻔", dataIndex: "dept.name" }, 
               { title: "⻆⾊", dataIndex: "role.name" },
               { title: "状态", dataIndex: "enableState" },
               { title: "更新时间", slotName: "updateAtColumn" },
               { title: "操作", slotName: "actionColumn", width: 200 },
            ],
            pagination:{ current: 1, pageSize: 10, total: 0, showTotal: true },
        };
    },
    mounted() {
        this.fetchData();
    },
    methods: {
        dayjs,
        async fetchData() {
            this.loading = true;
            try {
                const res = await getUserList({
                    page: this.pagination.current - 1, 
                    size: this.pagination.pageSize,
                    ...this.query,
                });
                this.tableData = res.content;
                this.pagination.total = res.totalElements
            } finally {
                this.loading = false;
            }
        },
        handleSearch() {
            this.pagination.current = 1;
            this.fetchData();
        },
        handleReset() {
            this.query.username = "";
            this.query.name = "";
            this.query.enableState = "";
            this.handleSearch();
        },
        onPageChange(page) {
            this.pagination.current = page;
            this.fetchData();
        },
        handleResetPwd(record) {
          this.$refs.resetPwdModal.open(record.id);
        },
        async handleToggle(record) {
          await toggleUser(record.id);
          this.$message.success("操作成功");
          this.fetchData(); // 刷新列表
          },
    },
};
</script>

<style scoped>
  .page-container {
    padding: 20px;
    background: white;
  }
</style>