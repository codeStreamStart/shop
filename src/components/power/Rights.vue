<template>
  <div>
    <!-- 面包屑导航区域 -->
    <el-breadcrumb separator-class="el-icon-arrow-right">
      <el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>权限管理</el-breadcrumb-item>
      <el-breadcrumb-item>权限列表</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 卡片视图 -->
    <el-card>
      <el-table :data="rightsList" border stripe v-loading="loading">
        <el-table-column type="index" label="序号"></el-table-column>
        <el-table-column label="权限名称" prop="authName"></el-table-column>
        <el-table-column label="路径" prop="path"></el-table-column>
        <el-table-column label="权限等级" prop="level">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.level === '0'">一级</el-tag>
            <el-tag v-else-if="scope.row.level === '1'" type="success">二级</el-tag>
            <el-tag v-else type="warning">三级</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: "Rights",
  
  computed: {
    // 映射权限模块的 getters
    ...mapGetters({
      rightsList: 'rights/getRightsList',
      loading: 'rights/getLoading'
    })
  },
  
  created() {
    this.fetchRightsList();
  },
  
  methods: {
    // 映射权限模块的 actions
    ...mapActions({
      fetchRightsListData: 'rights/fetchRightsList'
    }),
    
    // 获取权限列表的包装方法
    async fetchRightsList() {
      const result = await this.fetchRightsListData();
      if (!result.success) {
        this.$message.error(result.message);
      }
    }
  }
};
</script>

<style lang="less" scoped>
</style>