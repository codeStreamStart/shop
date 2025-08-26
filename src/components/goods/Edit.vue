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
                <el-input v-model="editForm.goods_name"></el-input>
              </el-form-item>
              <el-form-item label="商品价格" prop="goods_price">
                <el-input v-model="editForm.goods_price" type="number"></el-input>
              </el-form-item>
              <el-form-item label="商品重量" prop="goods_weight">
                <el-input v-model="editForm.goods_weight" type="number"></el-input>
              </el-form-item>
              <el-form-item label="商品数量" prop="goods_number">
                <el-input v-model="editForm.goods_number" type="number"></el-input>
              </el-form-item>
              <el-form-item label="商品分类" prop="goods_cat">
                <el-cascader
                  v-model="editForm.goods_cat"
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
              <quill-editor v-model="editForm.goods_introduce"></quill-editor>
              <!-- 更新商品的按钮 -->
              <el-button type="primary" class="btnAdd" @click="updateGoods"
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
import _ from 'lodash'
export default {
  name: "Edit",
  data() {
    return {
      loading: true,
      goodsId: '',
      activeIndex: "0",
      //  编辑商品的表单数据对象
      editForm: {
        goods_name: "",
        goods_price: 0,
        goods_weight: 0,
        goods_number: 0,
        // 商品所处分类数组
        goods_cat: [],
        // 图片数组
        pics: [],
        // 商品的详情描述
        goods_introduce: "",
        attrs: [],
      },
      //  编辑表单商品的验证规则对象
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
      //   所有商品分类数据
      catelist: [],
      cateProps: {
        label: "cat_name",
        value: "cat_id",
        children: "children",
        expandTrigger: "hover",
      },
      //   动态参数列表数据
      manyTableData: [],
      //   静态属性列表数据
      onlyTableData: [],
      //   上传图片的URL地址
      uploadUrl: "http://127.0.0.1:8888/api/private/v1/upload",
      //   图片上传组件的headers请求头对象
      headersObj: {
        Authorization: window.sessionStorage.getItem("token"),
      },
      //   预览图片的url地址
      previewPath: "",
      //   控制预览图片对话框的显示与隐藏
      previewDialogVisible: false,
      // 文件列表
      fileList: []
    };
  },
  created() {
    this.goodsId = this.$route.params.id
    this.getCateList()
    this.getGoodsDetail()
  },
  methods: {
    // 获取所有商品分类数据
    async getCateList() {
      const { data: res } = await this.$http.get("categories");
      if (res.meta.status !== 200) {
        return this.$message.error("获取商品分类数据失败！");
      }
      this.catelist = res.data;
    },
    
    // 获取商品详情
    async getGoodsDetail() {
      try {
        const { data: res } = await this.$http.get(`goods/${this.goodsId}`)
        if (res.meta.status !== 200) {
          return this.$message.error("获取商品详情失败！")
        }
        
        // 填充表单数据
        const goods = res.data
        this.editForm = {
          goods_name: goods.goods_name,
          goods_price: goods.goods_price,
          goods_weight: goods.goods_weight,
          goods_number: goods.goods_number,
          goods_cat: this.parseGoodsCat(goods.goods_cat), // 解析分类数据
          pics: goods.pics || [],
          goods_introduce: goods.goods_introduce || "",
          attrs: goods.attrs || []
        }
        
        // 设置文件列表用于显示现有图片
        this.fileList = (goods.pics || []).map(pic => ({
          name: pic.pics_id,
          url: this.getFullImageUrl(pic.pics_mid)
        }))
        
        this.loading = false
      } catch (error) {
        this.$message.error("获取商品详情失败！")
        this.loading = false
      }
    },
    
    // 解析商品分类字符串为数组
    parseGoodsCat(catStr) {
      if (!catStr) return []
      return catStr.split(',').map(id => parseInt(id))
    },
    
    // 获取完整的图片URL
    getFullImageUrl(relativePath) {
      if (!relativePath) return ''
      return `http://127.0.0.1:8888/${relativePath}`
    },
    
    // 级联选择器选中项变化时触发这个函数
    handleChange() {
      if (this.editForm.goods_cat.length !== 3) {
        this.editForm.goods_cat = [];
      }
    },
    
    // 切换标签页之前触发
    beforeTabLeave(activeName, oldActiveName) {
      if (oldActiveName === "0" && this.editForm.goods_cat.length !== 3) {
        this.$message.error("请先选择商品分类！");
        return false;
      }
    },
    
    // 标签页被点击时触发
    async tabClicked() {
      if (this.activeIndex === "1") {
        const { data: res } = await this.$http.get(
          `categories/${this.cateId}/attributes`,
          {
            params: { sel: "many" },
          }
        );
        if (res.meta.status !== 200) {
          return this.$message.error("获取动态参数列表失败！");
        }
        res.data.forEach((item) => {
          item.attr_vals =
            item.attr_vals.length === 0 ? [] : item.attr_vals.split(" ");
        });
        this.manyTableData = res.data;
      } else if (this.activeIndex === "2") {
        const { data: res } = await this.$http.get(
          `categories/${this.cateId}/attributes`,
          {
            params: { sel: "only" },
          }
        );
        if (res.meta.status !== 200) {
          return this.$message.error("获取静态属性列表失败！");
        }
        this.onlyTableData = res.data;
      }
    },
    
    // 处理图片预览效果
    handlePreview(file) {
      this.previewPath = file.response ? file.response.data.url : file.url;
      this.previewDialogVisible = true;
    },
    
    // 处理移除图片的操作
    handleRemove(file) {
      const filePath = file.response ? file.response.data.tmp_path : file.url;
      const i = this.editForm.pics.findIndex((x) => x.pic === filePath);
      this.editForm.pics.splice(i, 1);
    },
    
    // 删除现有图片
    removePic(index) {
      this.$confirm('确认删除这张图片吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.editForm.pics.splice(index, 1)
        this.fileList.splice(index, 1)
        this.$message.success('图片删除成功！')
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    
    // 监听图片上传成功的事件
    handleSuccess(response) {
      const picInfo = { pic: response.data.tmp_path };
      this.editForm.pics.push(picInfo);
    },
    
    // 更新商品
    updateGoods() {
      this.$refs.editFormRef.validate(async (valid) => {
        if (!valid) {
          return this.$message.error("请填写必要的表单项！");
        }
        
        // 处理级联选择器
        const form = _.cloneDeep(this.editForm);
        form.goods_cat = form.goods_cat.join(",");
        
        // 处理动态参数
        this.manyTableData.forEach((item) => {
          const newInfo = {
            attr_id: item.attr_id,
            attr_value: item.attr_vals.join(" "),
          };
          this.editForm.attrs.push(newInfo);
        });
        
        // 处理静态属性
        this.onlyTableData.forEach((item) => {
          const newInfo = {
            attr_id: item.attr_id,
            attr_value: item.attr_vals,
          };
          this.editForm.attrs.push(newInfo);
        });
        
        form.attrs = this.editForm.attrs;
        
        // 发起请求更新商品信息
        const { data: res } = await this.$http.put(`goods/${this.goodsId}`, form);
        if (res.meta.status !== 200) {
          return this.$message.error("更新商品失败！");
        }
        
        this.$message.success("更新商品成功！");
        this.$router.push("/goods");
      });
    },
    
    // 返回商品列表
    goBack() {
      this.$router.push("/goods");
    },
  },
  computed: {
    cateId() {
      if (this.editForm.goods_cat.length === 3) {
        return this.editForm.goods_cat[2];
      }
      return null;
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