<template>
  <div>
    <!-- 面包屑导航区域 -->
    <el-breadcrumb separator-class="el-icon-arrow-right">
      <el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>商品管理</el-breadcrumb-item>
      <el-breadcrumb-item>编辑商品</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 卡片区域 -->
    <el-card>
      <!-- 提示区域 -->
      <el-alert
        title="编辑商品信息"
        type="info"
        center
        show-icon
        :closable="false"
      ></el-alert>
      
      <!-- 加载状态 -->
      <div v-if="loading" class="loading-container">
        <div class="loading-content">
          <i class="el-icon-loading loading-icon"></i>
          <p class="loading-text">正在加载商品数据...</p>
        </div>
      </div>

      <!-- 编辑表单 -->
      <div v-else>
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
          :model="editForm"
          :rules="editFormRules"
          ref="editFormRef"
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
                <el-input v-model="editGoodsName"></el-input>
              </el-form-item>
              <el-form-item label="商品价格" prop="goods_price">
                <el-input v-model="editGoodsPrice" type="number"></el-input>
              </el-form-item>
              <el-form-item label="商品重量" prop="goods_weight">
                <el-input v-model="editGoodsWeight" type="number"></el-input>
              </el-form-item>
              <el-form-item label="商品数量" prop="goods_number">
                <el-input v-model="editGoodsNumber" type="number"></el-input>
              </el-form-item>
              <el-form-item label="商品分类" prop="goods_cat">
                <el-cascader
                  v-model="editGoodsCat"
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
              <!-- 显示现有图片 -->
              <div class="existing-pics" v-if="editForm.pics && editForm.pics.length > 0">
                <h4>当前商品图片：</h4>
                <div class="pic-list">
                  <div 
                    v-for="(pic, index) in editForm.pics" 
                    :key="pic.pics_id || index"
                    class="pic-item"
                  >
                    <img :src="getFullImageUrl(pic.pics_mid)" alt="商品图片" class="pic-thumbnail">
                    <el-button 
                      type="danger" 
                      size="mini" 
                      @click="removePic(index)"
                      class="remove-btn"
                    >删除</el-button>
                  </div>
                </div>
              </div>
              
              <!-- action表示图片要上传到的后台API地址 -->
              <el-upload
                :action="uploadUrl"
                :on-preview="handlePreview"
                :on-remove="handleRemove"
                list-type="picture"
                :headers="headersObj"
                :on-success="handleSuccess"
                :file-list="fileList"
              >
                <el-button size="small" type="primary">上传新图片</el-button>
              </el-upload>
            </el-tab-pane>
            <el-tab-pane label="商品内容" name="4">
              <!-- 富文本编辑器组件 -->
              <quill-editor v-model="editGoodsIntroduce"></quill-editor>
              <!-- 更新商品的按钮 -->
              <el-button type="primary" class="btnAdd" @click="updateGoodsInfo"
                >更新商品</el-button
              >
              <el-button @click="goBack">取消</el-button>
            </el-tab-pane>
          </el-tabs>
        </el-form>
      </div>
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
  name: "Edit",
  data() {
    return {
      // 编辑表单商品的验证规则对象
      editFormRules: {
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
      loading: 'goods/getEditLoading',
      _activeIndex: 'goods/getEditActiveIndex', // 使用私有名称
      _editForm: 'goods/getEditForm', // 使用私有名称
      catelist: 'goods/getCategoriesList',
      cateProps: 'goods/getCateProps',
      manyTableData: 'goods/getEditManyTableData',
      onlyTableData: 'goods/getEditOnlyTableData',
      uploadConfig: 'goods/getUploadConfig',
      _previewPath: 'goods/getPreviewPath',
      _previewDialogVisible: 'goods/getPreviewDialogVisible',
      currentCateId: 'goods/getEditCurrentCateId',
      goodsId: 'goods/getCurrentGoodsId',
      fileList: 'goods/getEditFileList',
      getFullImageUrl: 'goods/getFullImageUrl'
    }),
    
    // activeIndex 的双向绑定计算属性
    activeIndex: {
      get() {
        return this._activeIndex;
      },
      set(value) {
        this.$store.commit('goods/SET_EDIT_ACTIVE_INDEX', value);
      }
    },
    
    // editForm 的双向绑定计算属性
    editForm: {
      get() {
        return this._editForm;
      },
      set(value) {
        this.$store.commit('goods/SET_EDIT_FORM', value);
      }
    },
    
    // 表单字段的双向绑定计算属性
    editGoodsName: {
      get() { return this._editForm.goods_name; },
      set(value) { 
        this.$store.commit('goods/UPDATE_EDIT_FORM_FIELD', { field: 'goods_name', value }); 
      }
    },
    editGoodsPrice: {
      get() { return this._editForm.goods_price; },
      set(value) { 
        this.$store.commit('goods/UPDATE_EDIT_FORM_FIELD', { field: 'goods_price', value }); 
      }
    },
    editGoodsWeight: {
      get() { return this._editForm.goods_weight; },
      set(value) { 
        this.$store.commit('goods/UPDATE_EDIT_FORM_FIELD', { field: 'goods_weight', value }); 
      }
    },
    editGoodsNumber: {
      get() { return this._editForm.goods_number; },
      set(value) { 
        this.$store.commit('goods/UPDATE_EDIT_FORM_FIELD', { field: 'goods_number', value }); 
      }
    },
    editGoodsCat: {
      get() { return this._editForm.goods_cat; },
      set(value) { 
        this.$store.commit('goods/UPDATE_EDIT_FORM_FIELD', { field: 'goods_cat', value }); 
      }
    },
    editGoodsIntroduce: {
      get() { return this._editForm.goods_introduce; },
      set(value) { 
        this.$store.commit('goods/UPDATE_EDIT_FORM_FIELD', { field: 'goods_introduce', value }); 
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
    
    // 当前分类ID（兼容原模板中的 cateId 变量名）
    cateId() {
      return this.currentCateId;
    }
  },
  
  created() {
    const goodsId = this.$route.params.id;
    this.initEditGoodsPage(goodsId);
  },
  
  methods: {
    // 映射商品模块的 actions
    ...mapActions({
      initEditGoodsPage: 'goods/initEditGoodsPage',
      fetchEditManyAttributes: 'goods/fetchEditManyAttributes',
      fetchEditOnlyAttributes: 'goods/fetchEditOnlyAttributes',
      handleEditCascaderChange: 'goods/handleEditCascaderChange',
      updateGoods: 'goods/updateGoods',
      handleEditImageUploadSuccess: 'goods/handleEditImageUploadSuccess',
      handleEditImageRemove: 'goods/handleEditImageRemove',
      handleEditImagePreview: 'goods/handleEditImagePreview'
    }),
    
    // 级联选择器选中项变化时触发这个函数
    handleChange() {
      this.handleEditCascaderChange();
    },
    
    // 切换标签页之前触发
    beforeTabLeave(activeName, oldActiveName) {
      if (oldActiveName === "0" && this.editGoodsCat.length !== 3) {
        this.$message.error("请先选择商品分类！");
        return false;
      }
    },
    
    // 标签页被点击时触发
    async tabClicked() {
      if (this.activeIndex === "1") {
        const result = await this.fetchEditManyAttributes(this.cateId);
        if (!result.success) {
          this.$message.error(result.message || "获取动态参数列表失败！");
        }
      } else if (this.activeIndex === "2") {
        const result = await this.fetchEditOnlyAttributes(this.cateId);
        if (!result.success) {
          this.$message.error(result.message || "获取静态属性列表失败！");
        }
      }
    },
    
    // 处理图片预览效果
    handlePreview(file) {
      this.handleEditImagePreview(file);
    },
    
    // 处理移除图片的操作
    handleRemove(file) {
      this.handleEditImageRemove({ file });
    },
    
    // 删除现有图片
    removePic(index) {
      this.$confirm('确认删除这张图片吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.handleEditImageRemove({ index });
        this.$message.success('图片删除成功！');
      }).catch(() => {
        this.$message.info('已取消删除');
      });
    },
    
    // 监听图片上传成功的事件
    handleSuccess(response) {
      this.handleEditImageUploadSuccess(response);
    },
    
    // 更新商品
    async updateGoodsInfo() {
      this.$refs.editFormRef.validate(async (valid) => {
        if (!valid) {
          return this.$message.error("请填写必要的表单项！");
        }
        
        const result = await this.updateGoods();
        if (!result.success) {
          this.$message.error(result.message);
        } else {
          this.$message.success(result.message);
          this.$router.push("/goods");
        }
      });
    },
    
    // 返回商品列表
    goBack() {
      this.$router.push("/goods");
    },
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
  margin-top: 15px;
}

// 自定义加载状态样式
.loading-container {
  text-align: center;
  padding: 50px;
  
  .loading-content {
    display: inline-block;
    
    .loading-icon {
      font-size: 32px;
      color: #409eff;
      animation: rotate 2s linear infinite;
      display: block;
      margin-bottom: 10px;
    }
    
    .loading-text {
      margin: 0;
      color: #606266;
      font-size: 14px;
    }
  }
}

// 旋转动画
@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.existing-pics {
  margin-bottom: 20px;
  
  h4 {
    margin-bottom: 10px;
    color: #606266;
  }
  
  .pic-list {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
  }
  
  .pic-item {
    position: relative;
    width: 150px;
    height: 150px;
    border: 1px solid #dcdfe6;
    border-radius: 6px;
    overflow: hidden;
    
    .pic-thumbnail {
      width: 100%;
      height: 120px;
      object-fit: cover;
    }
    
    .remove-btn {
      position: absolute;
      bottom: 5px;
      left: 50%;
      transform: translateX(-50%);
      padding: 3px 8px;
      font-size: 12px;
    }
  }
}
</style>