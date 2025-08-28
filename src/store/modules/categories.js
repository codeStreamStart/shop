import axios from 'axios'

const categories = {
  namespaced: true,
  
  state: {
    // 商品分类数据列表
    categoriesList: [],
    // 总数据条数
    total: 0,
    // 查询条件
    queryInfo: {
      type: 3,
      pagenum: 1,
      pagesize: 5
    },
    // 对话框显示状态
    addCateDialogVisible: false,
    editCateDialogVisible: false,
    // 表单数据
    addCateForm: {
      cat_name: '',
      cat_pid: 0,
      cat_level: 0
    },
    editCateForm: {},
    // 父级分类列表
    parentCateList: [],
    // 选中的父级分类ID数组
    selectedKeys: [],
    // 级联选择器配置
    cascaderProps: {
      label: 'cat_name',
      value: 'cat_id',
      children: 'children',
      checkStrictly: true,
      expandTrigger: 'hover'
    },
    // 表格列定义
    columns: [
      {
        label: '分类名称',
        prop: 'cat_name'
      },
      {
        label: '是否有效',
        type: 'template',
        template: 'isok'
      },
      {
        label: '排序',
        type: 'template', 
        template: 'order'
      },
      {
        label: '操作',
        type: 'template',
        template: 'opt'
      }
    ],
    // 加载状态
    loading: false
  },

  mutations: {
    // 设置分类列表
    SET_CATEGORIES_LIST(state, { result, total }) {
      state.categoriesList = result
      state.total = total
    },
    
    // 更新查询信息
    SET_QUERY_INFO(state, queryInfo) {
      state.queryInfo = { ...state.queryInfo, ...queryInfo }
    },
    
    // 设置分页信息
    SET_PAGE_SIZE(state, pagesize) {
      state.queryInfo.pagesize = pagesize
    },
    
    SET_PAGE_NUM(state, pagenum) {
      state.queryInfo.pagenum = pagenum
    },
    
    // 控制对话框显示
    SET_ADD_CATE_DIALOG_VISIBLE(state, visible) {
      state.addCateDialogVisible = visible
    },
    
    SET_EDIT_CATE_DIALOG_VISIBLE(state, visible) {
      state.editCateDialogVisible = visible
    },
    
    // 设置表单数据
    SET_ADD_CATE_FORM(state, form) {
      state.addCateForm = { ...form }
    },
    
    UPDATE_ADD_CATE_FORM_FIELD(state, { field, value }) {
      state.addCateForm[field] = value
    },
    
    RESET_ADD_CATE_FORM(state) {
      state.addCateForm = {
        cat_name: '',
        cat_pid: 0,
        cat_level: 0
      }
    },
    
    SET_EDIT_CATE_FORM(state, form) {
      state.editCateForm = { ...form }
    },
    
    UPDATE_EDIT_CATE_FORM_FIELD(state, { field, value }) {
      state.editCateForm[field] = value
    },
    
    RESET_EDIT_CATE_FORM(state) {
      state.editCateForm = {}
    },
    
    // 设置父级分类列表
    SET_PARENT_CATE_LIST(state, parentCateList) {
      state.parentCateList = parentCateList
    },
    
    // 设置选中的父级分类
    SET_SELECTED_KEYS(state, keys) {
      state.selectedKeys = keys
    },
    
    RESET_SELECTED_KEYS(state) {
      state.selectedKeys = []
    },
    
    // 设置加载状态
    SET_LOADING(state, loading) {
      state.loading = loading
    }
  },

  actions: {
    // 获取商品分类列表
    async fetchCategoriesList({ commit, state }) {
      try {
        commit('SET_LOADING', true)
        const { data: res } = await axios.get('categories', {
          params: state.queryInfo
        })
        
        if (res.meta.status !== 200) {
          throw new Error('获取商品分类失败！')
        }
        
        commit('SET_CATEGORIES_LIST', {
          result: res.data.result,
          total: res.data.total
        })
        
        return { success: true }
      } catch (error) {
        console.error('获取商品分类失败:', error)
        return { 
          success: false, 
          message: error.message || '获取商品分类失败！' 
        }
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    // 分页处理
    async handlePageSizeChange({ dispatch, commit }, pagesize) {
      commit('SET_PAGE_SIZE', pagesize)
      return await dispatch('fetchCategoriesList')
    },
    
    async handlePageChange({ dispatch, commit }, pagenum) {
      commit('SET_PAGE_NUM', pagenum)
      return await dispatch('fetchCategoriesList')
    },
    
    // 获取父级分类列表
    async fetchParentCateList({ commit }) {
      try {
        const { data: res } = await axios.get('categories', {
          params: { type: 2 }
        })
        
        if (res.meta.status !== 200) {
          throw new Error('获取父级分类数据失败！')
        }
        
        commit('SET_PARENT_CATE_LIST', res.data)
        return { success: true }
      } catch (error) {
        console.error('获取父级分类数据失败:', error)
        return { 
          success: false, 
          message: error.message || '获取父级分类数据失败！' 
        }
      }
    },
    
    // 添加分类
    async addCategory({ commit, dispatch, state }) {
      try {
        const { data: res } = await axios.post('categories', state.addCateForm)
        
        if (res.meta.status !== 201) {
          throw new Error('添加分类失败！')
        }
        
        commit('SET_ADD_CATE_DIALOG_VISIBLE', false)
        commit('RESET_ADD_CATE_FORM')
        commit('RESET_SELECTED_KEYS')
        await dispatch('fetchCategoriesList')
        
        return { success: true, message: '添加分类成功！' }
      } catch (error) {
        console.error('添加分类失败:', error)
        return { 
          success: false, 
          message: error.message || '添加分类失败！' 
        }
      }
    },
    
    // 获取分类详情（用于编辑）
    async fetchCategoryDetail({ commit }, categoryId) {
      try {
        const { data: res } = await axios.get(`categories/${categoryId}`)
        
        if (res.meta.status !== 200) {
          throw new Error('查询分类信息失败！')
        }
        
        commit('SET_EDIT_CATE_FORM', res.data)
        commit('SET_EDIT_CATE_DIALOG_VISIBLE', true)
        
        return { success: true }
      } catch (error) {
        console.error('查询分类信息失败:', error)
        return { 
          success: false, 
          message: error.message || '查询分类信息失败！' 
        }
      }
    },
    
    // 更新分类信息
    async updateCategory({ commit, dispatch, state }) {
      try {
        const { data: res } = await axios.put(
          `categories/${state.editCateForm.cat_id}`,
          { cat_name: state.editCateForm.cat_name }
        )
        
        if (res.meta.status !== 200) {
          throw new Error('更新商品分类失败！')
        }
        
        commit('SET_EDIT_CATE_DIALOG_VISIBLE', false)
        commit('RESET_EDIT_CATE_FORM')
        await dispatch('fetchCategoriesList')
        
        return { success: true, message: '更新商品分类成功！' }
      } catch (error) {
        console.error('更新商品分类失败:', error)
        return { 
          success: false, 
          message: error.message || '更新商品分类失败！' 
        }
      }
    },
    
    // 删除分类
    async deleteCategory({ dispatch }, categoryId) {
      try {
        const { data: res } = await axios.delete(`categories/${categoryId}`)
        
        if (res.meta.status !== 200) {
          throw new Error('删除商品分类失败')
        }
        
        await dispatch('fetchCategoriesList')
        return { success: true, message: '删除商品分类成功' }
      } catch (error) {
        console.error('删除商品分类失败:', error)
        return { 
          success: false, 
          message: error.message || '删除商品分类失败' 
        }
      }
    },
    
    // 处理级联选择器变化
    handleParentCateChange({ commit, state }, selectedKeys) {
      commit('SET_SELECTED_KEYS', selectedKeys)
      
      const addCateForm = { ...state.addCateForm }
      
      if (selectedKeys.length > 0) {
        // 父级分类的id
        addCateForm.cat_pid = selectedKeys[selectedKeys.length - 1]
        // 为当前分类的等级赋值
        addCateForm.cat_level = selectedKeys.length
      } else {
        // 父级分类的Id
        addCateForm.cat_pid = 0
        // 为当前分类的等级赋值
        addCateForm.cat_level = 0
      }
      
      commit('SET_ADD_CATE_FORM', addCateForm)
    },
    
    // 准备添加分类
    async prepareAddCategory({ commit, dispatch }) {
      // 先获取父级分类的数据列表
      const result = await dispatch('fetchParentCateList')
      if (result.success) {
        commit('SET_ADD_CATE_DIALOG_VISIBLE', true)
      }
      return result
    },
    
    // 重置对话框
    resetAddCateDialog({ commit }) {
      commit('SET_ADD_CATE_DIALOG_VISIBLE', false)
      commit('RESET_ADD_CATE_FORM')
      commit('RESET_SELECTED_KEYS')
    },
    
    resetEditCateDialog({ commit }) {
      commit('SET_EDIT_CATE_DIALOG_VISIBLE', false)
      commit('RESET_EDIT_CATE_FORM')
    }
  },

  getters: {
    // 获取分类列表
    getCategoriesList: state => state.categoriesList,
    
    // 获取分页信息
    getQueryInfo: state => state.queryInfo,
    
    // 获取总数
    getTotal: state => state.total,
    
    // 获取对话框状态
    getAddCateDialogVisible: state => state.addCateDialogVisible,
    getEditCateDialogVisible: state => state.editCateDialogVisible,
    
    // 获取表单数据
    getAddCateForm: state => state.addCateForm,
    getEditCateForm: state => state.editCateForm,
    
    // 获取父级分类列表
    getParentCateList: state => state.parentCateList,
    
    // 获取选中的父级分类
    getSelectedKeys: state => state.selectedKeys,
    
    // 获取级联选择器配置
    getCascaderProps: state => state.cascaderProps,
    
    // 获取表格列定义
    getColumns: state => state.columns,
    
    // 获取加载状态
    getLoading: state => state.loading
  }
}

export default categories