<template>
  <div>
    <el-breadcrumb separator-class="el-icon-arrow-right">
      <el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>商品管理</el-breadcrumb-item>
      <el-breadcrumb-item>商品列表</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 卡片视图区域 -->
    <el-card>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-input
            placeholder="请输入内容"
            v-model="searchQuery"
            clearable
            @clear="handleClearSearch"
          >
            <el-button
              slot="append"
              icon="el-icon-search"
              @click="handleSearch"
            ></el-button>
          </el-input>
        </el-col>
        <el-col :span="4">
          <el-button type="primary" @click="goAddPage">添加商品</el-button>
        </el-col>
      </el-row>

      <!-- table表格区域 -->
      <el-table :data="goodslist" border stripe v-loading="loading">
        <el-table-column type="index" label="序号"></el-table-column>
        <el-table-column label="商品名称" prop="goods_name"></el-table-column>
        <el-table-column
          label="商品价格(元)"
          prop="goods_price"
          width="100px"
        ></el-table-column>
        <el-table-column
          label="商品重量"
          prop="goods_weight"
          width="70px"
        ></el-table-column>
        <el-table-column label="创建时间" prop="add_time" width="140px">
          <template slot-scope="scope">
            {{ scope.row.add_time | dateFormat }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="130px">
          <template slot-scope="scope">
            <el-button
              type="primary"
              icon="el-icon-edit"
              size="mini"
              @click="goEditPage(scope.row.goods_id)"
            ></el-button>
            <el-button
              type="danger"
              icon="el-icon-delete"
              size="mini"
              @click="removeById(scope.row.goods_id)"
            ></el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页区域 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="queryInfo.pagenum"
        :page-sizes="[5, 10, 15, 20]"
        :page-size="queryInfo.pagesize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        background
      >
      </el-pagination>
    </el-card>
  </div>
</template>
<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  computed: {
    // 映射商品模块的 getters
    ...mapGetters({
      goodsList: 'goods/getGoodsList',
      queryInfo: 'goods/getQueryInfo',
      total: 'goods/getTotal',
      loading: 'goods/getLoading'
    }),
    
    // 为了兼容原模板中的 goodslist 变量名
    goodslist() {
      return this.goodsList;
    },
    
    // 搜索关键词的双向绑定计算属性
    searchQuery: {
      get() { return this.queryInfo.query; },
      set(value) { this.$store.commit('goods/UPDATE_SEARCH_QUERY', value); }
    }
  },
  
  created() {
    this.fetchGoodsList();
  },
  
  methods: {
    // 映射商品模块的 actions
    ...mapActions({
      fetchGoodsListData: 'goods/fetchGoodsList',
      searchGoods: 'goods/searchGoods',
      handlePageSizeChange: 'goods/handlePageSizeChange',
      handlePageChange: 'goods/handlePageChange',
      deleteGoods: 'goods/deleteGoods',
      clearSearch: 'goods/clearSearch'
    }),
    
    // 获取商品列表的包装方法
    async fetchGoodsList() {
      const result = await this.fetchGoodsListData();
      if (!result.success) {
        this.$message.error(result.message);
      } else {
        this.$message.success(result.message);
      }
    },
    
    // 搜索处理
    async handleSearch() {
      const result = await this.searchGoods(this.searchQuery);
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    
    // 清空搜索处理
    async handleClearSearch() {
      const result = await this.clearSearch();
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    
    // 监听pagesize改变
    async handleSizeChange(newSize) {
      const result = await this.handlePageSizeChange(newSize);
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    
    // 监听pagenum改变
    async handleCurrentChange(newPage) {
      const result = await this.handlePageChange(newPage);
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    
    // 删除商品
    async removeById(id) {
      const confirmResult = await this.$confirm(
        "此操作将永久删除该商品, 是否继续?",
        "提示",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }
      ).catch(err => err);

      if (confirmResult !== "confirm") {
        return this.$message.info("已取消删除！");
      }

      const result = await this.deleteGoods(id);
      if (!result.success) {
        this.$message.error(result.message);
      } else {
        this.$message.success(result.message);
      }
    },
    
    // 添加商品
    goAddPage() {
      this.$router.push("/goods/add");
    },
    
    // 编辑商品
    goEditPage(id) {
      this.$router.push(`/goods/edit/${id}`);
    },
  },
};
</script>

<style lang="less" scoped>
</style>