import axios from 'axios'

const roles = {
  namespaced: true,
  
  state: {
    // 角色列表
    rolesList: [],
    // 对话框显示状态
    addRoleDialogVisible: false,
    editRolesDialogVisible: false,
    setRightDialogVisible: false,
    // 表单数据
    addFormRole: {
      roleName: '',
      roleDesc: ''
    },
    editRolesForm: {},
    // 当前角色ID（用于权限分配）
    currentRoleId: '',
    // 默认选中的权限节点
    defaultCheckedKeys: [],
    // 加载状态
    loading: false
  },

  mutations: {
    // 设置角色列表
    SET_ROLES_LIST(state, rolesList) {
      state.rolesList = rolesList
    },
    
    // 控制对话框显示
    SET_ADD_ROLE_DIALOG_VISIBLE(state, visible) {
      state.addRoleDialogVisible = visible
    },
    
    SET_EDIT_ROLES_DIALOG_VISIBLE(state, visible) {
      state.editRolesDialogVisible = visible
    },
    
    SET_RIGHT_DIALOG_VISIBLE(state, visible) {
      state.setRightDialogVisible = visible
    },
    
    // 设置表单数据
    SET_ADD_FORM_ROLE(state, form) {
      state.addFormRole = { ...form }
    },
    
    UPDATE_ADD_FORM_ROLE_FIELD(state, { field, value }) {
      state.addFormRole[field] = value
    },
    
    RESET_ADD_FORM_ROLE(state) {
      state.addFormRole = {
        roleName: '',
        roleDesc: ''
      }
    },
    
    SET_EDIT_ROLES_FORM(state, form) {
      state.editRolesForm = { ...form }
    },
    
    UPDATE_EDIT_ROLES_FORM_FIELD(state, { field, value }) {
      state.editRolesForm[field] = value
    },
    
    RESET_EDIT_ROLES_FORM(state) {
      state.editRolesForm = {}
    },
    
    // 设置当前角色ID
    SET_CURRENT_ROLE_ID(state, roleId) {
      state.currentRoleId = roleId
    },
    
    // 设置默认选中的权限
    SET_DEFAULT_CHECKED_KEYS(state, keys) {
      state.defaultCheckedKeys = keys
    },
    
    RESET_DEFAULT_CHECKED_KEYS(state) {
      state.defaultCheckedKeys = []
    },
    
    // 更新角色权限
    UPDATE_ROLE_RIGHTS(state, { roleId, newRights }) {
      const role = state.rolesList.find(r => r.id === roleId)
      if (role) {
        role.children = newRights
      }
    },
    
    // 设置加载状态
    SET_LOADING(state, loading) {
      state.loading = loading
    }
  },

  actions: {
    // 获取角色列表
    async fetchRolesList({ commit }) {
      try {
        commit('SET_LOADING', true)
        const { data: res } = await axios.get('roles')
        
        if (res.meta.status !== 200) {
          throw new Error('获取角色列表失败！')
        }
        
        commit('SET_ROLES_LIST', res.data)
        return { success: true }
      } catch (error) {
        console.error('获取角色列表失败:', error)
        return { 
          success: false, 
          message: error.message || '获取角色列表失败！' 
        }
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    // 添加角色
    async addRole({ commit, dispatch, state }) {
      try {
        const { data: res } = await axios.post('roles', state.addFormRole)
        
        if (res.meta.status !== 201) {
          throw new Error('添加角色信息失败')
        }
        
        commit('SET_ADD_ROLE_DIALOG_VISIBLE', false)
        commit('RESET_ADD_FORM_ROLE')
        await dispatch('fetchRolesList')
        
        return { success: true, message: '添加角色信息成功' }
      } catch (error) {
        console.error('添加角色失败:', error)
        return { 
          success: false, 
          message: error.message || '添加角色信息失败' 
        }
      }
    },
    
    // 获取角色详情（用于编辑）
    async fetchRoleDetail({ commit }, roleId) {
      try {
        const { data: res } = await axios.get(`roles/${roleId}`)
        
        if (res.meta.status !== 200) {
          throw new Error('查询角色信息失败！')
        }
        
        commit('SET_EDIT_ROLES_FORM', res.data)
        commit('SET_EDIT_ROLES_DIALOG_VISIBLE', true)
        
        return { success: true }
      } catch (error) {
        console.error('获取角色详情失败:', error)
        return { 
          success: false, 
          message: error.message || '查询角色信息失败！' 
        }
      }
    },
    
    // 更新角色信息
    async updateRole({ commit, dispatch, state }) {
      try {
        const { data: res } = await axios.put(
          `roles/${state.editRolesForm.roleId}`,
          {
            roleName: state.editRolesForm.roleName,
            roleDesc: state.editRolesForm.roleDesc
          }
        )
        
        if (res.meta.status !== 200) {
          throw new Error('更新角色信息失败！')
        }
        
        commit('SET_EDIT_ROLES_DIALOG_VISIBLE', false)
        commit('RESET_EDIT_ROLES_FORM')
        await dispatch('fetchRolesList')
        
        return { success: true, message: '更新角色信息成功！' }
      } catch (error) {
        console.error('更新角色失败:', error)
        return { 
          success: false, 
          message: error.message || '更新角色信息失败！' 
        }
      }
    },
    
    // 删除角色
    async deleteRole({ dispatch }, roleId) {
      try {
        const { data: res } = await axios.delete(`roles/${roleId}`)
        
        if (res.meta.status !== 200) {
          throw new Error('删除角色失败')
        }
        
        await dispatch('fetchRolesList')
        return { success: true, message: '删除角色成功' }
      } catch (error) {
        console.error('删除角色失败:', error)
        return { 
          success: false, 
          message: error.message || '删除角色失败' 
        }
      }
    },
    
    // 删除角色权限
    async removeRoleRight({ commit }, { roleId, rightId }) {
      try {
        const { data: res } = await axios.delete(`roles/${roleId}/rights/${rightId}`)
        
        if (res.meta.status !== 200) {
          throw new Error('删除权限失败！')
        }
        
        commit('UPDATE_ROLE_RIGHTS', { roleId, newRights: res.data })
        return { success: true, message: '删除权限成功' }
      } catch (error) {
        console.error('删除权限失败:', error)
        return { 
          success: false, 
          message: error.message || '删除权限失败！' 
        }
      }
    },
    
    // 准备权限分配
    async prepareRightAssignment({ commit }, roleId) {
      commit('SET_CURRENT_ROLE_ID', roleId)
      commit('SET_RIGHT_DIALOG_VISIBLE', true)
    },
    
    // 分配角色权限
    async assignRoleRights({ commit, dispatch, state }, rightsIds) {
      try {
        const { data: res } = await axios.post(
          `roles/${state.currentRoleId}/rights`,
          { rids: rightsIds }
        )
        
        if (res.meta.status !== 200) {
          throw new Error('分配权限失败！')
        }
        
        commit('SET_RIGHT_DIALOG_VISIBLE', false)
        commit('RESET_DEFAULT_CHECKED_KEYS')
        await dispatch('fetchRolesList')
        
        return { success: true, message: '更改权限成功！' }
      } catch (error) {
        console.error('分配权限失败:', error)
        return { 
          success: false, 
          message: error.message || '分配权限失败！' 
        }
      }
    },
    
    // 重置对话框
    resetAddRoleDialog({ commit }) {
      commit('SET_ADD_ROLE_DIALOG_VISIBLE', false)
      commit('RESET_ADD_FORM_ROLE')
    },
    
    resetEditRoleDialog({ commit }) {
      commit('SET_EDIT_ROLES_DIALOG_VISIBLE', false)
      commit('RESET_EDIT_ROLES_FORM')
    },
    
    resetRightDialog({ commit }) {
      commit('SET_RIGHT_DIALOG_VISIBLE', false)
      commit('RESET_DEFAULT_CHECKED_KEYS')
    }
  },

  getters: {
    // 获取角色列表
    getRolesList: state => state.rolesList,
    
    // 获取对话框状态
    getAddRoleDialogVisible: state => state.addRoleDialogVisible,
    getEditRolesDialogVisible: state => state.editRolesDialogVisible,
    getRightDialogVisible: state => state.setRightDialogVisible,
    
    // 获取表单数据
    getAddFormRole: state => state.addFormRole,
    getEditRolesForm: state => state.editRolesForm,
    
    // 获取当前角色ID
    getCurrentRoleId: state => state.currentRoleId,
    
    // 获取默认选中的权限
    getDefaultCheckedKeys: state => state.defaultCheckedKeys,
    
    // 获取加载状态
    getLoading: state => state.loading
  }
}

export default roles