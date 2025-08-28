<template>
  <div>
    <!-- 面包屑导航区域 -->
    <el-breadcrumb separator-class="el-icon-arrow-right">
      <el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>商品管理</el-breadcrumb-item>
      <el-breadcrumb-item>商品分类</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 卡片视图区域 -->
    <el-card>
      <el-row>
        <el-col>
          <el-button type="primary" @click="showAddCateDialog"
            >添加分类</el-button
          >
        </el-col>
      </el-row>

      <!-- 表格 -->
      <tree-table
        class="treeTable"
        :data="catelist"
        :columns="columns"
        :selection-type="false"
        :expand-type="false"
        show-index
        index-text="序号"
        border
        :show-row-hover="false"
        v-loading="loading"
      >
        <!-- 是否有效 -->
        <template slot="isok" slot-scope="scope">
          <i
            class="el-icon-success"
            v-if="scope.row.cat_deleted === false"
            style="color: lightgreen"
          ></i>
          <i class="el-icon-error" v-else style="color: red"></i>
        </template>
        <!-- 排序 -->
        <template slot="order" slot-scope="scope">
          <el-tag size="mini" v-if="scope.row.cat_level === 0">一级</el-tag>
          <el-tag
            type="success"
            size="mini"
            v-else-if="scope.row.cat_level === 1"
            >二级</el-tag
          >
          <el-tag type="warning" size="mini" v-else>三级</el-tag>
        </template>
        <!-- 操作 -->
        <template slot="opt" slot-scope="scope">
          <el-button
            type="primary"
            icon="el-icon-edit"
            size="mini"
            @click="showCateEditDialog(scope.row.cat_id)"
            >编辑</el-button
          >
          <el-button 
          type="danger" 
          icon="el-icon-delete" 
          size="mini" 
          @click="removeCateById(scope.row.cat_id)"
            >删除</el-button>
        </template>
      </tree-table>

      <!-- 分页区域 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="queryInfo.pagenum"
        :page-sizes="[3, 5, 10, 15]"
        :page-size="queryInfo.pagesize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
      >
      </el-pagination>
    </el-card>

    <!-- 添加分类的对话框 -->
    <el-dialog
      title="添加分类"
      :visible.sync="addCateDialogVisible"
      width="50%"
      @close="addCateDialogClosed"
    >
      <!-- 添加分类的表单 -->
      <el-form
        :model="addCateForm"
        :rules="addCateFormRules"
        ref="addCateFormRef"
        label-width="100px"
      >
        <el-form-item label="分类名称：" prop="cat_name">
          <el-input v-model="addCateFormCatName"></el-input>
        </el-form-item>
        <el-form-item label="父级分类：">
          <!-- options用来指定数据源 -->
          <!-- props用来指定配置对象 -->
          <el-cascader
            :options="parentCateList"
            :props="cascaderProps"
            v-model="selectedKeys"
            @change="parentCateChanged"
            clearable
          >
          </el-cascader>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeAddCateDialog">取 消</el-button>
        <el-button type="primary" @click="addCate">确 定</el-button>
      </span>
    </el-dialog>

    <!--修改分类的对话框-->
    <el-dialog
      title="修改分类"
      :visible.sync="editCateDialogVisible"
      width="50%"
      @close="editCateDialogClosed"
    >
      <el-form
        :model="editCateForm"
        :rules="editCateRules"
        ref="editCateRef"
        label-width="100px"
      >
        <el-form-item label="分类名称：" prop="cat_name">
          <el-input v-model="editCateFormCatName"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeEditCateDialog">取 消</el-button>
        <el-button type="primary" @click="editCateFormDialog">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: "Cate",
  data() {
    return {
      // 添加分类表单的验证规则对象
      addCateFormRules: {
        cat_name: [
          { required: true, message: "请输入分类名称", trigger: "blur" },
        ],
      },
      // 修改分类表单的验证规则对象
      editCateRules: {
        cat_name: [
          { required: true, message: "请输入分类名称", trigger: "blur" },
        ],
      },
    };
  },
  
  computed: {
    // 映射商品分类模块的 getters
    ...mapGetters({
      categoriesList: 'categories/getCategoriesList',
      queryInfo: 'categories/getQueryInfo',
      total: 'categories/getTotal',
      addCateDialogVisible: 'categories/getAddCateDialogVisible',
      editCateDialogVisible: 'categories/getEditCateDialogVisible',
      addCateForm: 'categories/getAddCateForm',
      editCateForm: 'categories/getEditCateForm',
      parentCateList: 'categories/getParentCateList',
      selectedKeys: 'categories/getSelectedKeys',
      cascaderProps: 'categories/getCascaderProps',
      columns: 'categories/getColumns',
      loading: 'categories/getLoading'
    }),
    
    // 为了兼容原模板中的 catelist 变量名
    catelist() {
      return this.categoriesList;
    },
    
    // 表单字段的双向绑定计算属性
    addCateFormCatName: {
      get() { return this.addCateForm.cat_name; },
      set(value) { this.$store.commit('categories/UPDATE_ADD_CATE_FORM_FIELD', { field: 'cat_name', value }); }
    },
    
    editCateFormCatName: {
      get() { return this.editCateForm.cat_name; },
      set(value) { this.$store.commit('categories/UPDATE_EDIT_CATE_FORM_FIELD', { field: 'cat_name', value }); }
    }
  },
  
  created() {
    this.fetchCategoriesList();
  },
  
  methods: {
    // 映射商品分类模块的 actions
    ...mapActions({
      fetchCategoriesData: 'categories/fetchCategoriesList',
      handlePageSizeChange: 'categories/handlePageSizeChange',
      handlePageChange: 'categories/handlePageChange',
      prepareAddCategory: 'categories/prepareAddCategory',
      addCategory: 'categories/addCategory',
      fetchCategoryDetail: 'categories/fetchCategoryDetail',
      updateCategory: 'categories/updateCategory',
      deleteCategory: 'categories/deleteCategory',
      handleParentCateChange: 'categories/handleParentCateChange',
      resetAddCateDialog: 'categories/resetAddCateDialog',
      resetEditCateDialog: 'categories/resetEditCateDialog'
    }),
    
    // 获取商品分类数据的包装方法
    async fetchCategoriesList() {
      const result = await this.fetchCategoriesData();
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
    
    // 点击按钮，展示添加分类的对话框
    async showAddCateDialog() {
      const result = await this.prepareAddCategory();
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    
    // 选择项发生变化触发这个函数
    parentCateChanged() {
      this.handleParentCateChange(this.selectedKeys);
    },
    
    // 点击按钮，添加新的分类
    addCate() {
      this.$refs.addCateFormRef.validate(async (valid) => {
        if (!valid) return;
        
        const result = await this.addCategory();
        if (!result.success) {
          this.$message.error(result.message);
        } else {
          this.$message.success(result.message);
        }
      });
    },
    
    // 监听对话框的关闭事件，重置表单数据
    addCateDialogClosed() {
      this.$refs.addCateFormRef.resetFields();
      this.resetAddCateDialog();
    },
    
    // 展示分类信息的对话框
    async showCateEditDialog(id) {
      const result = await this.fetchCategoryDetail(id);
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    
    // 修改分类信息并提交
    editCateFormDialog() {
      this.$refs.editCateRef.validate(async (valid) => {
        if (!valid) return;
        
        const result = await this.updateCategory();
        if (!result.success) {
          this.$message.error(result.message);
        } else {
          this.$message.success(result.message);
        }
      });
    },
    
    // 监听编辑对话框的关闭事件
    editCateDialogClosed() {
      this.$refs.editCateRef.resetFields();
      this.resetEditCateDialog();
    },
    
    // 根据id删除对应的商品分类信息
    async removeCateById(id) {
      const confirmResult = await this.$confirm(
        '此操作将永久删除该分类, 是否继续?',
        '提示',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).catch(err => err)
      
      if (confirmResult !== 'confirm') {
        return this.$message.info('已经取消删除')
      }
      
      const result = await this.deleteCategory(id);
      if (!result.success) {
        this.$message.error(result.message);
      } else {
        this.$message.success(result.message);
      }
    },
    
    // 关闭添加分类对话框
    closeAddCateDialog() {
      this.$store.commit('categories/SET_ADD_CATE_DIALOG_VISIBLE', false);
    },
    
    // 关闭编辑分类对话框
    closeEditCateDialog() {
      this.$store.commit('categories/SET_EDIT_CATE_DIALOG_VISIBLE', false);
      this.resetEditCateDialog();
    }
  },
};
</script>

<style lang="less" scoped>
.treeTable {
  margin-top: 15px;
}

.el-cascader {
  width: 100%;
}
</style>