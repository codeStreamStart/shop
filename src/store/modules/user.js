import axios from 'axios'

const user = {
  namespaced: true,
  
  state: {
    // 用户列表数据
    userList: [],
    // 分页信息
    queryInfo: {
      query: '',
      pagenum: 1,
      pagesize: 2
    },
    // 总数据条数
    total: 0,
    // 对话框显示状态
    addDialogVisible: false,
    editDialogVisible: false,
    setRoleDialogVisible: false,
    // 表单数据
    addForm: {
      username: '',
      password: '',
      email: '',
      mobile: ''
    },
    editForm: {},
    // 当前用户信息（用于分配角色）
    userInfo: {},
    // 选中的角色ID
    selectedRoleId: '',
    // 加载状态
    loading: false
  },

  mutations: {
    // 设置用户列表
    SET_USER_LIST(state, { users, total }) {
      state.userList = users
      state.total = total
    },
    
    // 更新查询信息
    SET_QUERY_INFO(state, queryInfo) {
      state.queryInfo = { ...state.queryInfo, ...queryInfo }
    },
    
    // 重置查询条件
    RESET_QUERY(state) {
      state.queryInfo.query = ''
    },
    
    // 设置分页信息
    SET_PAGE_SIZE(state, pagesize) {
      state.queryInfo.pagesize = pagesize
    },
    
    SET_PAGE_NUM(state, pagenum) {
      state.queryInfo.pagenum = pagenum
    },
    
    // 控制对话框显示
    SET_ADD_DIALOG_VISIBLE(state, visible) {
      state.addDialogVisible = visible
    },
    
    SET_EDIT_DIALOG_VISIBLE(state, visible) {
      state.editDialogVisible = visible
    },
    
    SET_ROLE_DIALOG_VISIBLE(state, visible) {
      state.setRoleDialogVisible = visible
    },
    
    // 设置表单数据
    SET_ADD_FORM(state, form) {
      state.addForm = { ...form }
    },
    
    // 更新添加表单字段
    UPDATE_ADD_FORM_FIELD(state, { field, value }) {
      state.addForm[field] = value
    },
    
    RESET_ADD_FORM(state) {
      state.addForm = {
        username: '',
        password: '',
        email: '',
        mobile: ''
      }
    },
    
    SET_EDIT_FORM(state, form) {
      state.editForm = { ...form }
    },
    
    // 更新编辑表单字段
    UPDATE_EDIT_FORM_FIELD(state, { field, value }) {
      state.editForm[field] = value
    },
    
    RESET_EDIT_FORM(state) {
      state.editForm = {}
    },
    
    // 更新用户状态
    UPDATE_USER_STATE(state, { userId, newState }) {
      const user = state.userList.find(u => u.id === userId)
      if (user) {
        user.mg_state = newState
      }
    },
    
    // 设置角色相关信息
    SET_USER_INFO(state, userInfo) {
      state.userInfo = { ...userInfo }
    },
    
    SET_SELECTED_ROLE_ID(state, roleId) {
      state.selectedRoleId = roleId
    },
    
    RESET_ROLE_INFO(state) {
      state.userInfo = {}
      state.selectedRoleId = ''
    },
    
    // 设置加载状态
    SET_LOADING(state, loading) {
      state.loading = loading
    }
  },

  actions: {
    // 获取用户列表
    async fetchUserList({ commit, state }) {
      try {
        commit('SET_LOADING', true)
        const { data: res } = await axios.get('users', {
          params: state.queryInfo
        })
        
        if (res.meta.status !== 200) {
          throw new Error('获取用户列表失败！')
        }
        
        commit('SET_USER_LIST', {
          users: res.data.users,
          total: res.data.total
        })
        
        return { success: true }
      } catch (error) {
        console.error('获取用户列表失败:', error)
        return { 
          success: false, 
          message: error.message || '获取用户列表失败！' 
        }
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    // 搜索用户
    async searchUsers({ dispatch, commit }, query = '') {
      commit('SET_QUERY_INFO', { query, pagenum: 1 })
      return await dispatch('fetchUserList')
    },
    
    // 分页处理
    async handlePageSizeChange({ dispatch, commit }, pagesize) {
      commit('SET_PAGE_SIZE', pagesize)
      return await dispatch('fetchUserList')
    },
    
    async handlePageChange({ dispatch, commit }, pagenum) {
      commit('SET_PAGE_NUM', pagenum)
      return await dispatch('fetchUserList')
    },
    
    // 更改用户状态
    async changeUserState({ commit, dispatch }, { userId, newState }) {
      try {
        const { data: res } = await axios.put(
          `users/${userId}/state/${newState}`
        )
        
        if (res.meta.status !== 200) {
          throw new Error('更新用户状态失败')
        }
        
        commit('UPDATE_USER_STATE', { userId, newState })
        return { success: true, message: '更新用户状态成功' }
      } catch (error) {
        console.error('更新用户状态失败:', error)
        return { 
          success: false, 
          message: error.message || '更新用户状态失败' 
        }
      }
    },
    
    // 添加用户
    async addUser({ commit, dispatch, state }) {
      try {
        const { data: res } = await axios.post('users', state.addForm)
        
        if (res.meta.status !== 201) {
          throw new Error('添加用户信息失败')
        }
        
        commit('SET_ADD_DIALOG_VISIBLE', false)
        commit('RESET_ADD_FORM')
        await dispatch('fetchUserList')
        
        return { success: true, message: '添加用户信息成功' }
      } catch (error) {
        console.error('添加用户失败:', error)
        return { 
          success: false, 
          message: error.message || '添加用户信息失败' 
        }
      }
    },
    
    // 获取用户详情（用于编辑）
    async fetchUserDetail({ commit }, userId) {
      try {
        const { data: res } = await axios.get(`users/${userId}`)
        
        if (res.meta.status !== 200) {
          throw new Error('查询用户信息失败！')
        }
        
        commit('SET_EDIT_FORM', res.data)
        commit('SET_EDIT_DIALOG_VISIBLE', true)
        
        return { success: true }
      } catch (error) {
        console.error('获取用户详情失败:', error)
        return { 
          success: false, 
          message: error.message || '查询用户信息失败！' 
        }
      }
    },
    
    // 更新用户信息
    async updateUser({ commit, dispatch, state }) {
      try {
        const { data: res } = await axios.put(`users/${state.editForm.id}`, {
          email: state.editForm.email,
          mobile: state.editForm.mobile
        })
        
        if (res.meta.status !== 200) {
          throw new Error('更新用户信息失败！')
        }
        
        commit('SET_EDIT_DIALOG_VISIBLE', false)
        commit('RESET_EDIT_FORM')
        await dispatch('fetchUserList')
        
        return { success: true, message: '更新用户信息成功！' }
      } catch (error) {
        console.error('更新用户失败:', error)
        return { 
          success: false, 
          message: error.message || '更新用户信息失败！' 
        }
      }
    },
    
    // 删除用户
    async deleteUser({ dispatch }, userId) {
      try {
        const { data: res } = await axios.delete(`users/${userId}`)
        
        if (res.meta.status !== 200) {
          throw new Error('删除用户失败')
        }
        
        await dispatch('fetchUserList')
        return { success: true, message: '删除用户成功' }
      } catch (error) {
        console.error('删除用户失败:', error)
        return { 
          success: false, 
          message: error.message || '删除用户失败' 
        }
      }
    },
    
    // 准备分配角色
    async prepareRoleAssignment({ commit }, userInfo) {
      commit('SET_USER_INFO', userInfo)
      commit('SET_ROLE_DIALOG_VISIBLE', true)
    },
    
    // 分配用户角色
    async assignUserRole({ commit, dispatch, state }) {
      try {
        if (!state.selectedRoleId) {
          throw new Error('请选择要分配的角色！')
        }
        
        const { data: res } = await axios.put(
          `users/${state.userInfo.id}/role`,
          { rid: state.selectedRoleId }
        )
        
        if (res.meta.status !== 200) {
          throw new Error('更新角色信息失败！')
        }
        
        commit('SET_ROLE_DIALOG_VISIBLE', false)
        commit('RESET_ROLE_INFO')
        await dispatch('fetchUserList')
        
        return { success: true, message: '更新角色信息成功！' }
      } catch (error) {
        console.error('分配角色失败:', error)
        return { 
          success: false, 
          message: error.message || '更新角色信息失败！' 
        }
      }
    },
    
    // 重置对话框
    resetAddDialog({ commit }) {
      commit('SET_ADD_DIALOG_VISIBLE', false)
      commit('RESET_ADD_FORM')
    },
    
    resetEditDialog({ commit }) {
      commit('SET_EDIT_DIALOG_VISIBLE', false)
      commit('RESET_EDIT_FORM')
    },
    
    resetRoleDialog({ commit }) {
      commit('SET_ROLE_DIALOG_VISIBLE', false)
      commit('RESET_ROLE_INFO')
    }
  },

  getters: {
    // 获取用户列表
    getUserList: state => state.userList,
    
    // 获取分页信息
    getQueryInfo: state => state.queryInfo,
    
    // 获取总数
    getTotal: state => state.total,
    
    // 获取对话框状态
    getAddDialogVisible: state => state.addDialogVisible,
    getEditDialogVisible: state => state.editDialogVisible,
    getRoleDialogVisible: state => state.setRoleDialogVisible,
    
    // 获取表单数据
    getAddForm: state => state.addForm,
    getEditForm: state => state.editForm,
    
    // 获取角色相关信息
    getUserInfo: state => state.userInfo,
    getSelectedRoleId: state => state.selectedRoleId,
    
    // 获取加载状态
    getLoading: state => state.loading
  }
}

export default user