<template>
  <div>
    <!-- 面包屑导航区域 -->
    <el-breadcrumb separator-class="el-icon-arrow-right">
      <el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>权限管理</el-breadcrumb-item>
      <el-breadcrumb-item>角色列表</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 卡片视图 -->
    <el-card>
      <!-- 添加角色按钮区域 -->
      <el-row>
        <el-col>
          <el-button type="primary" @click="showAddRoleDialog"
            >添加角色</el-button
          >
        </el-col>
      </el-row>

      <!-- 角色列表区域 -->
      <el-table :data="rolelist"  border stripe>
        <!-- 展开列 -->
        <el-table-column type="expand">
          <template slot-scope="scope">
            <el-row
              :class="['bdbottom', i1 === 0 ? 'bdtop' : '', 'vcenter']"
              v-for="(item1, i1) in scope.row.children"
              :key="`role-${scope.row.id}-L1-${i1}-${item1.id || i1}`"
            >
              <!-- 渲染一级权限 -->
              <el-col :span="5">
                <el-tag
                  closable
                  @close="removeRightById(scope.row, item1.id)"
                  >{{ item1.authName }}</el-tag
                >
                <i class="el-icon-caret-right"></i>
              </el-col>
              <!-- 渲染二级和三级权限 -->
              <el-col :span="19">
                <!-- 通过for循环嵌套渲染二级权限 -->
                <el-row
                  :class="[i2 === 0 ? '' : 'bdtop', 'vcenter']"
                  v-for="(item2, i2) in item1.children"
                  :key="`role-${scope.row.id}-L2-${i1}-${i2}-${item2.id || i2}`"
                >
                  <el-col :span="6">
                    <el-tag
                      type="success"
                      closable
                      @close="removeRightById(scope.row, item2.id)"
                      >{{ item2.authName }}</el-tag
                    >
                    <i class="el-icon-caret-right"></i>
                  </el-col>
                  <el-col :span="18">
                    <el-tag
                      v-for="(item3, i3) in item2.children"
                      :key="`role-${scope.row.id}-L3-${i1}-${i2}-${i3}-${item3.id || i3}`"
                      type="warning"
                      closable
                      @close="removeRightById(scope.row, item3.id)"
                      >{{ item3.authName }}</el-tag
                    >
                  </el-col>
                </el-row>
              </el-col>
            </el-row>
          </template>
        </el-table-column>
        <!-- 索引列 -->
        <el-table-column type="index" label="序号"></el-table-column>
        <el-table-column label="角色名称" prop="roleName"></el-table-column>
        <el-table-column label="角色描述" prop="roleDesc"></el-table-column>
        <el-table-column label="操作" width="300px">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="primary"
              icon="el-icon-edit"
              @click="showRolesEditDialog(scope.row.id)"
              >编辑</el-button
            >
            <el-button
              size="mini"
              type="danger"
              icon="el-icon-delete"
              @click="removeRolesById(scope.row.id)"
              >删除</el-button
            >
            <el-button
              size="mini"
              type="warning"
              icon="el-icon-setting"
              @click="showSetRightDialog(scope.row)"
              >分配权限</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加角色 -->
    <el-dialog
      title="添加角色信息"
      :visible.sync="addRoleDialogVisible"
      width="50%"
      @close="addRoleDialogClosed"
    >
      <!-- 内容主体区域 -->
      <el-form
        :model="addFormRole"
        :rules="FormRoleRules"
        ref="addFormRoleRef"
        label-width="80px"
      >
        <el-form-item label="角色名称" prop="roleName">
          <el-input v-model="addFormRoleName"></el-input>
        </el-form-item>
        <el-form-item label="角色描述" prop="roleDesc">
          <el-input v-model="addFormRoleDesc"></el-input>
        </el-form-item>
      </el-form>
      <!-- 底部区域 -->
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeAddRoleDialog">取 消</el-button>
        <el-button type="primary" @click="handleAddRole">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 修改角色 -->
    <el-dialog
      title="修改角色"
      :visible.sync="editRolesDialogVisible"
      width="50%"
      @close="editRolesDialogClosed"
    >
      <el-form
        :model="editRolesForm"
        :rules="FormRoleRules"
        ref="editRolesFormRef"
        label-width="80px"
      >
        <el-form-item label="角色名称" prop="roleName">
          <el-input v-model="editRolesFormRoleName"></el-input>
        </el-form-item>
        <el-form-item label="角色描述" prop="roleDesc">
          <el-input v-model="editRolesFormRoleDesc"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeEditRoleDialog">取 消</el-button>
        <el-button type="primary" @click="editRolesInfo">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 分配权限对话框 -->
    <el-dialog
      title="分配权限"
      :visible.sync="setRighgtDialogVisible"
      width="50%"
      @close="setRighgtDialogClosed"
    >
      <!-- 树形控件 获取权限信息 -->
      <el-tree
        :data="rightslist"
        :props="treeProps"
        show-checkbox
        node-key="id"
        :default-expand-all="true"
        :default-checked-keys="defKeys"
        ref="treeRef"
      ></el-tree>
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeRightDialog">取 消</el-button>
        <el-button type="primary" @click="allotRights">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: "Roles",
  data() {
    return {
      // 添加表单的验证规则对象
      FormRoleRules: {
        roleName: [
          { required: true, message: "请输入角色名称", trigger: "blur" },
          {
            min: 2,
            max: 10,
            message: "角色名称的长度在2~10个字符之间",
            trigger: "blur",
          },
        ],
        roleDesc: [
          { required: true, message: "请输入角色描述", trigger: "blur" },
          {
            min: 3,
            max: 10,
            message: "角色描述的长度在3~10个字符之间",
            trigger: "blur",
          },
        ],
      }
    };
  },
  
  computed: {
    // 映射角色模块的 getters
    ...mapGetters({
      rolesList: 'roles/getRolesList',
      addRoleDialogVisible: 'roles/getAddRoleDialogVisible', 
      editRolesDialogVisible: 'roles/getEditRolesDialogVisible',
      setRighgtDialogVisible: 'roles/getRightDialogVisible',
      addFormRole: 'roles/getAddFormRole',
      editRolesForm: 'roles/getEditRolesForm',
      currentRoleId: 'roles/getCurrentRoleId',
      defKeys: 'roles/getDefaultCheckedKeys',
      loading: 'roles/getLoading'
    }),
    // 映射权限模块的 getters
    ...mapGetters({
      rightslist: 'rights/getRightsList',
      treeProps: 'rights/getTreeProps'
    }),
    
    // 为了兼容原模板中的 rolelist 变量名
    rolelist() {
      return this.rolesList;
    },
    
    // 表单字段的双向绑定计算属性
    addFormRoleName: {
      get() { return this.addFormRole.roleName; },
      set(value) { this.$store.commit('roles/UPDATE_ADD_FORM_ROLE_FIELD', { field: 'roleName', value }); }
    },
    addFormRoleDesc: {
      get() { return this.addFormRole.roleDesc; },
      set(value) { this.$store.commit('roles/UPDATE_ADD_FORM_ROLE_FIELD', { field: 'roleDesc', value }); }
    },
    
    editRolesFormRoleName: {
      get() { return this.editRolesForm.roleName; },
      set(value) { this.$store.commit('roles/UPDATE_EDIT_ROLES_FORM_FIELD', { field: 'roleName', value }); }
    },
    editRolesFormRoleDesc: {
      get() { return this.editRolesForm.roleDesc; },
      set(value) { this.$store.commit('roles/UPDATE_EDIT_ROLES_FORM_FIELD', { field: 'roleDesc', value }); }
    }
  },
  created() {
    this.fetchRolesList();
  },
  methods: {
    // 映射角色模块的 actions
    ...mapActions({
      fetchRolesList: 'roles/fetchRolesList',
      addRole: 'roles/addRole',
      fetchRoleDetail: 'roles/fetchRoleDetail',
      updateRole: 'roles/updateRole',
      deleteRole: 'roles/deleteRole',
      removeRoleRight: 'roles/removeRoleRight',
      prepareRightAssignment: 'roles/prepareRightAssignment',
      assignRoleRights: 'roles/assignRoleRights',
      resetAddRoleDialog: 'roles/resetAddRoleDialog',
      resetEditRoleDialog: 'roles/resetEditRoleDialog',
      resetRightDialog: 'roles/resetRightDialog'
    }),
    // 映射权限模块的 actions  
    ...mapActions({
      fetchRightsTree: 'rights/fetchRightsTree'
    }),
    
    // 获取角色列表的包装方法
    async getRolesList() {
      const result = await this.fetchRolesList();
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    // 添加角色信息
    async handleAddRole() {
      this.$refs.addFormRoleRef.validate(async (valid) => {
        if (!valid) return;
        
        const result = await this.addRole();
        if (!result.success) {
          this.$message.error(result.message);
        } else {
          this.$message.success(result.message);
        }
      });
    },
    // 监听添加角色信息对话框的关闭事件
    addRoleDialogClosed() {
      this.$refs.addFormRoleRef.resetFields();
      this.resetAddRoleDialog();
    },
    // 展示编辑角色的对话框
    async showRolesEditDialog(id) {
      const result = await this.fetchRoleDetail(id);
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    // 监听修改角色对话框的关闭事件
    editRolesDialogClosed() {
      this.$refs.editRolesFormRef.resetFields();
      this.resetEditRoleDialog();
    },
    // 修改角色信息并提交
    editRolesInfo() {
      this.$refs.editRolesFormRef.validate(async (valid) => {
        if (!valid) return;
        
        const result = await this.updateRole();
        if (!result.success) {
          this.$message.error(result.message);
        } else {
          this.$message.success(result.message);
        }
      });
    },
    // 根据id删除对应的角色信息
    async removeRolesById(id) {
      const confirmResult = await this.$confirm(
        "此操作将永久删除该角色, 是否继续?",
        "提示",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }
      ).catch((err) => err);
      
      if (confirmResult !== "confirm") {
        return this.$message.info("已经取消删除");
      }
      
      const result = await this.deleteRole(id);
      if (!result.success) {
        this.$message.error(result.message);
      } else {
        this.$message.success(result.message);
      }
    },
    // 根据id删除对应的权限
    async removeRightById(role, rightId) {
      const confirmResult = await this.$confirm(
        "此操作将永久删除该用户对应权限, 是否继续?",
        "提示",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }
      ).catch((err) => err);
      
      if (confirmResult !== "confirm") {
        return this.$message.info("取消了删除");
      }
      
      const result = await this.removeRoleRight({ roleId: role.id, rightId });
      if (!result.success) {
        this.$message.error(result.message);
      }
    },
    // 展示分配权限的对话框
    async showSetRightDialog(role) {
      await this.prepareRightAssignment(role.id);
      
      const result = await this.fetchRightsTree();
      if (!result.success) {
        this.$message.error(result.message);
        return;
      }
      
      const defKeys = [];
      this.getLeafKeys(role, defKeys);
      this.$store.commit('roles/SET_DEFAULT_CHECKED_KEYS', defKeys);
    },
    // 通过递归的形式，获取角色下所有的三级权限的id，并保存到defKeys数组中
    getLeafKeys(node, arr) {
      // 如果当前node节点不包含children属性，则是三级节点
      if (!node.children) {
        return arr.push(node.id);
      }
      node.children.forEach((item) => this.getLeafKeys(item, arr));
    },
    // 监听分配权限对话框的关闭事件
    setRighgtDialogClosed() {
      this.resetRightDialog();
    },
    // 点击为角色分配权限
    async allotRights() {
      const keys = [
        ...this.$refs.treeRef.getCheckedKeys(),
        ...this.$refs.treeRef.getHalfCheckedKeys(),
      ];
      const idStr = keys.join(",");
      
      const result = await this.assignRoleRights(idStr);
      if (!result.success) {
        this.$message.error(result.message);
      } else {
        this.$message.success(result.message);
      }
    },
    
    // 显示添加角色对话框
    showAddRoleDialog() {
      this.$store.commit('roles/SET_ADD_ROLE_DIALOG_VISIBLE', true);
    },
    
    // 关闭添加角色对话框
    closeAddRoleDialog() {
      this.$store.commit('roles/SET_ADD_ROLE_DIALOG_VISIBLE', false);
    },
    
    // 关闭修改角色对话框
    closeEditRoleDialog() {
      this.$store.commit('roles/SET_EDIT_ROLES_DIALOG_VISIBLE', false);
      this.resetEditRoleDialog();
    },
    
    // 关闭分配权限对话框
    closeRightDialog() {
      this.$store.commit('roles/SET_RIGHT_DIALOG_VISIBLE', false);
      this.resetRightDialog();
    }
  },
};
</script>

<style lang="less" scoped>
.el-tag {
  margin: 7px;
}
.bdtop {
  border-top: 1px solid #eee;
}
.bdbottom {
  border-bottom: 1px solid #eee;
}
.vcenter {
  display: flex;
  align-items: center;
}
</style>