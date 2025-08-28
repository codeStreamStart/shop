<template>
  <div>
    <!-- 面包屑导航区域 -->
    <el-breadcrumb separator-class="el-icon-arrow-right">
      <el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>订单管理</el-breadcrumb-item>
      <el-breadcrumb-item>订单列表</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 卡片视图区域 -->
    <el-card>
      <el-row>
        <el-col :span="8">
          <!-- 搜索框 -->
          <el-input 
            placeholder="请输入内容" 
            v-model="searchQuery"
            @keyup.enter.native="searchOrders"
          >
            <el-button 
              slot="append" 
              icon="el-icon-search"
              @click="searchOrders"
            ></el-button>
          </el-input>
        </el-col>
      </el-row>

      <!-- 订单列表数据 -->
      <el-table 
        :data="orderlist" 
        border 
        stripe
        v-loading="loading"
      >
        <el-table-column type="index" label="序号"></el-table-column>
        <el-table-column label="订单编号" prop="order_number"></el-table-column>
        <el-table-column label="订单价格" prop="order_price"></el-table-column>
        <el-table-column label="是否付款" prop="pay_status">
          <template slot-scope="scope">
            <el-tag type="success" v-if="scope.row.pay_status === '1'"
              >已付款</el-tag
            >
            <el-tag type="danger" v-else>未付款</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="是否发货" prop="is_send"></el-table-column>
        <el-table-column label="下单时间" prop="create_time">
          <template slot-scope="scope">
            {{ scope.row.create_time | dateFormat }}
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template slot-scope>
            <el-button
              type="primary"
              icon="el-icon-edit"
              size="mini"
              @click="showBox"
            ></el-button>
            <el-button
              type="success"
              icon="el-icon-location"
              size="mini"
              @click="showProgressBox"
            ></el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页区域 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="queryInfo.pagenum"
        :page-sizes="[5, 10, 15]"
        :page-size="queryInfo.pagesize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
      >
      </el-pagination>
    </el-card>

    <!-- 修改地址对话框 -->
    <el-dialog
      title="修改地址"
      :visible.sync="addressVisible"
      width="50%"
      @close="addressDialogClosed"
    >
      <el-form
        :model="addressForm"
        :rules="addressFormRules"
        ref="addressFormRef"
        label-width="100px"
      >
        <el-form-item label="省市区/县" prop="address1">
          <el-cascader :options="cityData" v-model="addressFormAddress1">
          </el-cascader>
        </el-form-item>
        <el-form-item label="详细地址" prop="address2">
          <el-input v-model="addressFormAddress2"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="addressVisible = false">取 消</el-button>
        <el-button type="primary" @click="addressVisible = false"
          >确 定</el-button
        >
      </span>
    </el-dialog>

    <!-- 展示物流进度的对话框 -->
    <el-dialog title="物流进度" 
    :visible.sync="progressVisible" 
    width="50%">
      <!-- 时间线 -->
      <el-timeline>
        <el-timeline-item
          v-for="(activity, index) in progressInfo"
          :key="index"
          :timestamp="activity.time"
        >
          {{ activity.context }}
        </el-timeline-item>
      </el-timeline>
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import cityData from "./citydata";

export default {
  name: "Order",
  data() {
    return {
      // 地址表单验证规则
      addressFormRules: {
        address1: [
          { required: true, message: "请选择省市区/县", trigger: "blur" },
        ],
        address2: [
          { required: true, message: "请填写详细地址", trigger: "blur" },
        ],
      },
      // 城市数据
      cityData,
    };
  },
  
  computed: {
    // 映射订单模块的 getters
    ...mapGetters({
      orderList: 'orders/getOrderList',
      queryInfo: 'orders/getQueryInfo',
      total: 'orders/getTotal',
      loading: 'orders/getLoading',
      _searchQuery: 'orders/getSearchQuery',
      _addressVisible: 'orders/getAddressVisible',
      _addressForm: 'orders/getAddressForm',
      _progressVisible: 'orders/getProgressVisible',
      progressInfo: 'orders/getProgressInfo'
    }),
    
    // 为了兼容原模板中的 orderlist 变量名
    orderlist() {
      return this.orderList;
    },
    
    // 搜索框双向绑定
    searchQuery: {
      get() { return this._searchQuery; },
      set(value) { 
        this.$store.commit('orders/UPDATE_SEARCH_QUERY', value); 
      }
    },
    
    // 地址对话框双向绑定
    addressVisible: {
      get() { return this._addressVisible; },
      set(value) { 
        this.$store.commit('orders/SET_ADDRESS_VISIBLE', value); 
      }
    },
    
    // 地址表单双向绑定
    addressForm: {
      get() { return this._addressForm; },
      set(value) { 
        this.$store.commit('orders/SET_ADDRESS_FORM', value); 
      }
    },
    
    // 地址表单字段的双向绑定
    addressFormAddress1: {
      get() { return this._addressForm.address1; },
      set(value) { 
        this.$store.commit('orders/UPDATE_ADDRESS_FORM_FIELD', { 
          field: 'address1', 
          value 
        }); 
      }
    },
    addressFormAddress2: {
      get() { return this._addressForm.address2; },
      set(value) { 
        this.$store.commit('orders/UPDATE_ADDRESS_FORM_FIELD', { 
          field: 'address2', 
          value 
        }); 
      }
    },
    
    // 物流进度对话框双向绑定
    progressVisible: {
      get() { return this._progressVisible; },
      set(value) { 
        this.$store.commit('orders/SET_PROGRESS_VISIBLE', value); 
      }
    }
  },
  
  created() {
    this.fetchOrderListData();
  },
  
  methods: {
    // 映射订单模块的 actions
    ...mapActions({
      fetchOrderListData: 'orders/fetchOrderList',
      handlePageSizeChangeAction: 'orders/handlePageSizeChange',
      handlePageChangeAction: 'orders/handlePageChange',
      showAddressDialogAction: 'orders/showAddressDialog',
      closeAddressDialogAction: 'orders/closeAddressDialog',
      fetchProgressInfoAction: 'orders/fetchProgressInfo',
      closeProgressDialogAction: 'orders/closeProgressDialog',
      searchOrdersAction: 'orders/searchOrders'
    }),
    
    // 获取订单列表
    async getOrderList() {
      const result = await this.fetchOrderListData();
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    
    // 分页大小变化处理
    async handleSizeChange(newSize) {
      const result = await this.handlePageSizeChangeAction(newSize);
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    
    // 当前页变化处理
    async handleCurrentChange(newPage) {
      const result = await this.handlePageChangeAction(newPage);
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    
    // 搜索订单
    async searchOrders() {
      const result = await this.searchOrdersAction(this.searchQuery);
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    
    // 展示修改地址的对话框
    showBox() {
      this.showAddressDialogAction();
    },
    
    // 地址对话框关闭事件
    addressDialogClosed() {
      this.$refs.addressFormRef.resetFields();
      this.closeAddressDialogAction();
    },
    
    // 展示物流信息对话框
    async showProgressBox() {
      const result = await this.fetchProgressInfoAction();
      if (!result.success) {
        this.$message.error(result.message);
      }
    }
  },
};
</script>

<style lang="less" scoped>
.el-cascader {
  width: 100%;
}
</style>