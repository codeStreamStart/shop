<template>
  <div>
    <!-- 面包屑导航区域 -->
    <el-breadcrumb separator-class="el-icon-arrow-right">
      <el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>商品管理</el-breadcrumb-item>
      <el-breadcrumb-item>添加商品</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 卡片区域 -->
    <el-card>
      <!-- 提示区域 -->
      <el-alert
        title="添加商品信息"
        type="info"
        center
        show-icon
        :closable="false"
      ></el-alert>
      <!-- 步骤条区域 -->
      <el-steps
        :space="200"
        :active="activeIndex - 0"
        finish-status="success"
        align-center
      >
        <el-step title="基本信息"></el-step>
        <el-step title="商品参数"></el-step>
        <el-step title="商品属性"></el-step>
        <el-step title="商品图片"></el-step>
        <el-step title="商品内容"></el-step>
        <el-step title="完成"></el-step>
      </el-steps>

      <!-- tabs栏区域-->
      <el-form
        :model="addForm"
        :rules="addFormRules"
        ref="addFormRef"
        label-width="100px"
        label-position="top"
      >
        <el-tabs
          v-model="activeIndex"
          :tab-position="'left'"
          :before-leave="beforeTabLeave"
          @tab-click="tabClicked"
        >
          <el-tab-pane label="基本信息" name="0">
            <el-form-item label="商品名称" prop="goods_name">
              <el-input v-model="addGoodsName"></el-input>
            </el-form-item>
            <el-form-item label="商品价格" prop="goods_price">
              <el-input v-model="addGoodsPrice" type="number"></el-input>
            </el-form-item>
            <el-form-item label="商品重量" prop="goods_weight">
              <el-input v-model="addGoodsWeight" type="number"></el-input>
            </el-form-item>
            <el-form-item label="商品数量" prop="goods_number">
              <el-input v-model="addGoodsNumber" type="number"></el-input>
            </el-form-item>
            <el-form-item label="商品分类" prop="goods_cat">
              <el-cascader
                v-model="addGoodsCat"
                :options="catelist"
                :props="cateProps"
                @change="handleChange"
              ></el-cascader>
            </el-form-item>
          </el-tab-pane>
          <el-tab-pane label="商品参数" name="1">
            <!-- 渲染表单的item项 -->
            <el-form-item
              :label="item.attr_name"
              v-for="item in manyTableData"
              :key="item.attr_id"
            >
              <!-- 复选框组 -->
              <el-checkbox-group v-model="item.attr_vals">
                <el-checkbox
                  :label="cb"
                  v-for="(cb, i) in item.attr_vals"
                  :key="i"
                  border
                ></el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-tab-pane>
          <el-tab-pane label="商品属性" name="2">
            <el-form-item
              :label="item.attr_name"
              v-for="item in onlyTableData"
              :key="item.attr_id"
            >
              <el-input v-model="item.attr_vals"></el-input>
            </el-form-item>
          </el-tab-pane>
          <el-tab-pane label="商品图片" name="3">
            <!-- action表示图片要上传到的后台API地址 -->
            <el-upload
              :action="uploadUrl"
              :on-preview="handlePreview"
              :on-remove="handleRemove"
              list-type="picture"
              :headers="headersObj"
              :on-success="handleSuccess"
            >
              <el-button size="small" type="primary">点击上传</el-button>
            </el-upload>
          </el-tab-pane>
          <el-tab-pane label="商品内容" name="4">
            <!-- 富文本编辑器组件 -->
            <quill-editor v-model="addGoodsIntroduce"></quill-editor>
            <!-- 添加商品的按钮 -->
            <el-button type="primary" class="btnAdd" @click="add"
              >添加商品</el-button
            >
          </el-tab-pane>
        </el-tabs>
      </el-form>
    </el-card>

    <!-- 图片预览区域 -->
    <el-dialog
      title="图片预览"
      :visible.sync="previewDialogVisible"
      width="50%"
    >
      <img :src="previewPath" alt="" class="previewImg" />
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: "Add",
  data() {
    return {
      // 添加表单商品的验证规则对象
      addFormRules: {
        goods_name: {
          required: true,
          message: "请输入商品名称",
          trigger: "blur",
        },
        goods_price: {
          required: true,
          message: "请输入商品价格",
          trigger: "blur",
        },
        goods_weight: {
          required: true,
          message: "请输入商品重量",
          trigger: "blur",
        },
        goods_number: {
          required: true,
          message: "请输入商品数量",
          trigger: "blur",
        },
        goods_cat: {
          required: true,
          message: "请选择商品分类",
          trigger: "blur",
        },
      },
    };
  },
  
  computed: {
    // 映射商品模块的 getters
    ...mapGetters({
      _activeIndex: 'goods/getActiveIndex', // 使用私有名称
      _addForm: 'goods/getAddForm', // 使用私有名称
      catelist: 'goods/getCategoriesList',
      cateProps: 'goods/getCateProps',
      manyTableData: 'goods/getManyTableData',
      onlyTableData: 'goods/getOnlyTableData',
      uploadConfig: 'goods/getUploadConfig',
      _previewPath: 'goods/getPreviewPath',
      _previewDialogVisible: 'goods/getPreviewDialogVisible',
      currentCateId: 'goods/getCurrentCateId',
      loading: 'goods/getLoading'
    }),
    
    // activeIndex 的双向绑定计算属性
    activeIndex: {
      get() {
        return this._activeIndex;
      },
      set(value) {
        this.$store.commit('goods/SET_ACTIVE_INDEX', value);
      }
    },
    
    // addForm 的双向绑定计算属性
    addForm: {
      get() {
        return this._addForm;
      },
      set(value) {
        this.$store.commit('goods/SET_ADD_FORM', value);
      }
    },
    
    // 表单字段的双向绑定计算属性
    addGoodsName: {
      get() { return this._addForm.goods_name; },
      set(value) { 
        this.$store.commit('goods/UPDATE_ADD_FORM_FIELD', { field: 'goods_name', value }); 
      }
    },
    addGoodsPrice: {
      get() { return this._addForm.goods_price; },
      set(value) { 
        this.$store.commit('goods/UPDATE_ADD_FORM_FIELD', { field: 'goods_price', value }); 
      }
    },
    addGoodsWeight: {
      get() { return this._addForm.goods_weight; },
      set(value) { 
        this.$store.commit('goods/UPDATE_ADD_FORM_FIELD', { field: 'goods_weight', value }); 
      }
    },
    addGoodsNumber: {
      get() { return this._addForm.goods_number; },
      set(value) { 
        this.$store.commit('goods/UPDATE_ADD_FORM_FIELD', { field: 'goods_number', value }); 
      }
    },
    addGoodsCat: {
      get() { return this._addForm.goods_cat; },
      set(value) { 
        this.$store.commit('goods/UPDATE_ADD_FORM_FIELD', { field: 'goods_cat', value }); 
      }
    },
    addGoodsIntroduce: {
      get() { return this._addForm.goods_introduce; },
      set(value) { 
        this.$store.commit('goods/UPDATE_ADD_FORM_FIELD', { field: 'goods_introduce', value }); 
      }
    },
    
    // previewPath 的双向绑定计算属性
    previewPath: {
      get() {
        return this._previewPath;
      },
      set(value) {
        this.$store.commit('goods/SET_PREVIEW_PATH', value);
      }
    },
    
    // previewDialogVisible 的双向绑定计算属性
    previewDialogVisible: {
      get() {
        return this._previewDialogVisible;
      },
      set(value) {
        this.$store.commit('goods/SET_PREVIEW_DIALOG_VISIBLE', value);
      }
    },
    
    // 上传URL
    uploadUrl() {
      return this.uploadConfig.uploadUrl;
    },
    
    // 上传请求头
    headersObj() {
      return this.uploadConfig.headersObj;
    },
    
    // 当前分类ID
    cateId() {
      return this.currentCateId;
    }
  },
  
  created() {
    this.initAddGoodsPage();
  },
  
  methods: {
    // 映射商品模块的 actions
    ...mapActions({
      initAddGoodsPage: 'goods/initAddGoodsPage',
      fetchManyAttributes: 'goods/fetchManyAttributes',
      fetchOnlyAttributes: 'goods/fetchOnlyAttributes',
      handleCascaderChange: 'goods/handleCascaderChange',
      addGoods: 'goods/addGoods',
      handleImageUploadSuccess: 'goods/handleImageUploadSuccess',
      handleImageRemove: 'goods/handleImageRemove',
      handleImagePreview: 'goods/handleImagePreview'
    }),
    
    // 级联选择器选择项变化
    handleChange() {
      this.handleCascaderChange();
    },
    
    // 只要触发，就可以阻止标签页的切换
    beforeTabLeave(activeName, oldActiveName) {
      if (oldActiveName === "0" && this.addGoodsCat.length !== 3) {
        this.$message.error("请先选择商品分类");
        return false;
      }
    },
    
    // 当前激活的tab
    async tabClicked() {
      if (this.activeIndex === "1") {
        // 访问动态参数面板
        const result = await this.fetchManyAttributes(this.cateId);
        if (!result.success) {
          this.$message.error(result.message || "获取动态参数列表失败");
        }
      } else if (this.activeIndex === "2") {
        // 访问静态属性面板
        const result = await this.fetchOnlyAttributes(this.cateId);
        if (!result.success) {
          this.$message.error(result.message || "获取静态属性列表失败");
        }
      }
    },
    
    // 处理图片预览效果
    handlePreview(file) {
      this.handleImagePreview(file);
    },
    
    // 处理移除图片的操作
    handleRemove(file) {
      this.handleImageRemove(file);
    },
    
    // 监听图片上传成功的事件
    handleSuccess(response) {
      this.handleImageUploadSuccess(response);
    },
    
    // 添加商品
    async add() {
      this.$refs.addFormRef.validate(async (valid) => {
        if (!valid) {
          return this.$message.error("请填写必要的表单项！");
        }
        
        const result = await this.addGoods();
        if (!result.success) {
          this.$message.error(result.message);
        } else {
          this.$message.success(result.message);
          this.$router.push("/goods");
        }
      });
    }
  },
};
</script>

<style lang="less" scoped>
.el-checkbox {
  margin: 0 10px 0 0 !important;
}
.previewImg {
  width: 100%;
}
.btnAdd {
  margin-top: 10px;
}
</style>