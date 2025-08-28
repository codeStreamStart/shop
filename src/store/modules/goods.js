import axios from 'axios'

const goods = {
  namespaced: true,
  
  state: {
    // 商品列表数据
    goodsList: [],
    // 总数据条数
    total: 0,
    // 查询条件
    queryInfo: {
      query: '',
      pagenum: 1,
      pagesize: 10
    },
    // 加载状态
    loading: false,
    
    // 商品添加相关状态
    // 当前激活的步骤索引
    activeIndex: '0',
    // 添加商品的表单数据
    addForm: {
      goods_name: '',
      goods_price: 0,
      goods_weight: 0,
      goods_number: 0,
      goods_cat: [],
      pics: [],
      goods_introduce: '',
      attrs: []
    },
    // 商品分类数据
    categoriesList: [],
    // 级联选择器配置
    cateProps: {
      label: 'cat_name',
      value: 'cat_id',
      children: 'children',
      expandTrigger: 'hover'
    },
    // 动态参数列表数据
    manyTableData: [],
    // 静态属性列表数据
    onlyTableData: [],
    // 图片上传配置
    uploadConfig: {
      uploadUrl: 'http://127.0.0.1:8888/api/private/v1/upload',
      headersObj: {
        Authorization: ''
      }
    },
    // 商品编辑相关状态
    // 编辑模式的激活步骤索引
    editActiveIndex: '0',
    // 编辑商品的表单数据
    editForm: {
      goods_name: '',
      goods_price: 0,
      goods_weight: 0,
      goods_number: 0,
      goods_cat: [],
      pics: [],
      goods_introduce: '',
      attrs: []
    },
    // 编辑模式的动态参数列表数据
    editManyTableData: [],
    // 编辑模式的静态属性列表数据
    editOnlyTableData: [],
    // 当前编辑的商品ID
    currentGoodsId: '',
    // 编辑模式的文件列表
    editFileList: [],
    // 编辑页面加载状态
    editLoading: false,
    
    // 预览图片相关
    previewPath: '',
    previewDialogVisible: false
  },

  mutations: {
    // 设置商品列表
    SET_GOODS_LIST(state, { goods, total }) {
      state.goodsList = goods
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
    
    // 更新搜索关键词
    UPDATE_SEARCH_QUERY(state, query) {
      state.queryInfo.query = query
    },
    
    // 设置加载状态
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    
    // 商品添加相关 mutations
    // 设置激活步骤索引
    SET_ACTIVE_INDEX(state, activeIndex) {
      state.activeIndex = activeIndex
    },
    
    // 更新添加表单字段
    UPDATE_ADD_FORM_FIELD(state, { field, value }) {
      state.addForm[field] = value
    },
    
    // 设置添加表单数据
    SET_ADD_FORM(state, form) {
      state.addForm = { ...state.addForm, ...form }
    },
    
    // 重置添加表单
    RESET_ADD_FORM(state) {
      state.addForm = {
        goods_name: '',
        goods_price: 0,
        goods_weight: 0,
        goods_number: 0,
        goods_cat: [],
        pics: [],
        goods_introduce: '',
        attrs: []
      }
      state.activeIndex = '0'
    },
    
    // 设置商品分类数据
    SET_CATEGORIES_LIST(state, categoriesList) {
      state.categoriesList = categoriesList
    },
    
    // 设置动态参数数据
    SET_MANY_TABLE_DATA(state, manyTableData) {
      state.manyTableData = manyTableData
    },
    
    // 设置静态属性数据
    SET_ONLY_TABLE_DATA(state, onlyTableData) {
      state.onlyTableData = onlyTableData
    },
    
    // 更新上传配置
    UPDATE_UPLOAD_HEADERS(state, token) {
      state.uploadConfig.headersObj.Authorization = token
    },
    
    // 添加图片到列表
    ADD_PICTURE(state, picInfo) {
      state.addForm.pics.push(picInfo)
    },
    
    // 从图片列表中移除
    REMOVE_PICTURE(state, tempPath) {
      const index = state.addForm.pics.findIndex(x => x.pic === tempPath)
      if (index !== -1) {
        state.addForm.pics.splice(index, 1)
      }
    },
    
    // 设置预览图片
    SET_PREVIEW_PATH(state, previewPath) {
      state.previewPath = previewPath
    },
    
    // 控制预览对话框
    SET_PREVIEW_DIALOG_VISIBLE(state, visible) {
      state.previewDialogVisible = visible
    },
    
    // 添加属性到attrs数组
    ADD_ATTRIBUTE(state, attrInfo) {
      state.addForm.attrs.push(attrInfo)
    },
    
    // 重置attrs数组
    RESET_ATTRIBUTES(state) {
      state.addForm.attrs = []
    },
    
    // 商品编辑相关 mutations
    // 设置编辑模式的激活步骤索引
    SET_EDIT_ACTIVE_INDEX(state, activeIndex) {
      state.editActiveIndex = activeIndex
    },
    
    // 更新编辑表单字段
    UPDATE_EDIT_FORM_FIELD(state, { field, value }) {
      state.editForm[field] = value
    },
    
    // 设置编辑表单数据
    SET_EDIT_FORM(state, form) {
      state.editForm = { ...state.editForm, ...form }
    },
    
    // 重置编辑表单
    RESET_EDIT_FORM(state) {
      state.editForm = {
        goods_name: '',
        goods_price: 0,
        goods_weight: 0,
        goods_number: 0,
        goods_cat: [],
        pics: [],
        goods_introduce: '',
        attrs: []
      }
      state.editActiveIndex = '0'
      state.currentGoodsId = ''
      state.editFileList = []
      state.editManyTableData = []
      state.editOnlyTableData = []
    },
    
    // 设置当前编辑的商品ID
    SET_CURRENT_GOODS_ID(state, goodsId) {
      state.currentGoodsId = goodsId
    },
    
    // 设置编辑模式的动态参数数据
    SET_EDIT_MANY_TABLE_DATA(state, manyTableData) {
      state.editManyTableData = manyTableData
    },
    
    // 设置编辑模式的静态属性数据
    SET_EDIT_ONLY_TABLE_DATA(state, onlyTableData) {
      state.editOnlyTableData = onlyTableData
    },
    
    // 设置编辑模式的文件列表
    SET_EDIT_FILE_LIST(state, fileList) {
      state.editFileList = fileList
    },
    
    // 设置编辑页面加载状态
    SET_EDIT_LOADING(state, loading) {
      state.editLoading = loading
    },
    
    // 添加图片到编辑表单
    ADD_EDIT_PICTURE(state, picInfo) {
      state.editForm.pics.push(picInfo)
    },
    
    // 从编辑表单图片列表中移除
    REMOVE_EDIT_PICTURE(state, index) {
      state.editForm.pics.splice(index, 1)
      state.editFileList.splice(index, 1)
    },
    
    // 重置编辑属性数组
    RESET_EDIT_ATTRIBUTES(state) {
      state.editForm.attrs = []
    }
  },

  actions: {
    // 获取商品列表
    async fetchGoodsList({ commit, state }) {
      try {
        commit('SET_LOADING', true)
        const { data: res } = await axios.get('goods', {
          params: state.queryInfo
        })
        
        if (res.meta.status !== 200) {
          throw new Error('获取商品列表失败')
        }
        
        commit('SET_GOODS_LIST', {
          goods: res.data.goods,
          total: res.data.total
        })
        
        return { success: true, message: '获取商品列表成功' }
      } catch (error) {
        console.error('获取商品列表失败:', error)
        return { 
          success: false, 
          message: error.message || '获取商品列表失败' 
        }
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    // 搜索商品
    async searchGoods({ dispatch, commit }, query = '') {
      commit('UPDATE_SEARCH_QUERY', query)
      commit('SET_PAGE_NUM', 1) // 搜索时重置到第一页
      return await dispatch('fetchGoodsList')
    },
    
    // 分页处理
    async handlePageSizeChange({ dispatch, commit }, pagesize) {
      commit('SET_PAGE_SIZE', pagesize)
      return await dispatch('fetchGoodsList')
    },
    
    async handlePageChange({ dispatch, commit }, pagenum) {
      commit('SET_PAGE_NUM', pagenum)
      return await dispatch('fetchGoodsList')
    },
    
    // 删除商品
    async deleteGoods({ dispatch }, goodsId) {
      try {
        const { data: res } = await axios.delete(`goods/${goodsId}`)
        
        if (res.meta.status !== 200) {
          throw new Error('删除商品信息失败！')
        }
        
        // 删除成功后重新获取列表
        await dispatch('fetchGoodsList')
        return { success: true, message: '删除商品信息成功！' }
      } catch (error) {
        console.error('删除商品失败:', error)
        return { 
          success: false, 
          message: error.message || '删除商品信息失败！' 
        }
      }
    },
    
    // 清空搜索
    async clearSearch({ dispatch, commit }) {
      commit('RESET_QUERY')
      commit('SET_PAGE_NUM', 1)
      return await dispatch('fetchGoodsList')
    },
    
    // 商品添加相关 actions
    // 获取商品分类数据
    async fetchCategoriesList({ commit }) {
      try {
        const { data: res } = await axios.get('categories')
        
        if (res.meta.status !== 200) {
          throw new Error('获取商品分类数据失败')
        }
        
        commit('SET_CATEGORIES_LIST', res.data)
        return { success: true, message: '获取商品分类数据成功' }
      } catch (error) {
        console.error('获取商品分类数据失败:', error)
        return { 
          success: false, 
          message: error.message || '获取商品分类数据失败' 
        }
      }
    },
    
    // 获取动态参数列表
    async fetchManyAttributes({ commit }, cateId) {
      try {
        const { data: res } = await axios.get(`categories/${cateId}/attributes`, {
          params: { sel: 'many' }
        })
        
        if (res.meta.status !== 200) {
          throw new Error('获取动态参数列表失败')
        }
        
        // 处理属性值数组
        res.data.forEach(item => {
          item.attr_vals = item.attr_vals.length === 0 ? [] : item.attr_vals.split(' ')
        })
        
        commit('SET_MANY_TABLE_DATA', res.data)
        return { success: true }
      } catch (error) {
        console.error('获取动态参数列表失败:', error)
        return { 
          success: false, 
          message: error.message || '获取动态参数列表失败' 
        }
      }
    },
    
    // 获取静态属性列表
    async fetchOnlyAttributes({ commit }, cateId) {
      try {
        const { data: res } = await axios.get(`categories/${cateId}/attributes`, {
          params: { sel: 'only' }
        })
        
        if (res.meta.status !== 200) {
          throw new Error('获取静态属性列表失败')
        }
        
        commit('SET_ONLY_TABLE_DATA', res.data)
        return { success: true }
      } catch (error) {
        console.error('获取静态属性列表失败:', error)
        return { 
          success: false, 
          message: error.message || '获取静态属性列表失败' 
        }
      }
    },
    
    // 处理级联选择器变化
    handleCascaderChange({ commit, state }) {
      if (state.addForm.goods_cat.length !== 3) {
        commit('UPDATE_ADD_FORM_FIELD', { field: 'goods_cat', value: [] })
      }
    },
    
    // 添加商品
    async addGoods({ commit, state }) {
      try {
        commit('SET_LOADING', true)
        
        // 使用lodash深拷贝表单数据
        const form = JSON.parse(JSON.stringify(state.addForm))
        form.goods_cat = form.goods_cat.join(',')
        
        // 重置属性数组
        form.attrs = []
        
        // 处理动态参数
        state.manyTableData.forEach(item => {
          const newInfo = {
            attr_id: item.attr_id,
            attr_value: item.attr_vals.join(' ')
          }
          form.attrs.push(newInfo)
        })
        
        // 处理静态属性
        state.onlyTableData.forEach(item => {
          const newInfo = {
            attr_id: item.attr_id,
            attr_value: item.attr_vals
          }
          form.attrs.push(newInfo)
        })
        
        const { data: res } = await axios.post('goods', form)
        
        if (res.meta.status !== 201) {
          throw new Error('添加商品信息失败！')
        }
        
        // 重置表单
        commit('RESET_ADD_FORM')
        commit('SET_MANY_TABLE_DATA', [])
        commit('SET_ONLY_TABLE_DATA', [])
        
        return { success: true, message: '添加商品信息成功！' }
      } catch (error) {
        console.error('添加商品失败:', error)
        return { 
          success: false, 
          message: error.message || '添加商品信息失败！' 
        }
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    // 初始化添加商品页面
    async initAddGoodsPage({ commit, dispatch }) {
      // 重置表单
      commit('RESET_ADD_FORM')
      commit('SET_MANY_TABLE_DATA', [])
      commit('SET_ONLY_TABLE_DATA', [])
      
      // 更新上传token
      const token = window.sessionStorage.getItem('token')
      commit('UPDATE_UPLOAD_HEADERS', token)
      
      // 获取分类数据
      return await dispatch('fetchCategoriesList')
    },
    
    // 处理图片上传成功
    handleImageUploadSuccess({ commit }, response) {
      const picInfo = { pic: response.data.tmp_path }
      commit('ADD_PICTURE', picInfo)
    },
    
    // 处理图片移除
    handleImageRemove({ commit }, file) {
      const filePath = file.response.data.temp_path
      commit('REMOVE_PICTURE', filePath)
    },
    
    // 处理图片预览
    handleImagePreview({ commit }, file) {
      commit('SET_PREVIEW_PATH', file.response.data.url)
      commit('SET_PREVIEW_DIALOG_VISIBLE', true)
    },
    
    // 商品编辑相关 actions
    // 初始化编辑商品页面
    async initEditGoodsPage({ commit, dispatch }, goodsId) {
      // 重置表单
      commit('RESET_EDIT_FORM')
      commit('SET_CURRENT_GOODS_ID', goodsId)
      
      // 更新上传token
      const token = window.sessionStorage.getItem('token')
      commit('UPDATE_UPLOAD_HEADERS', token)
      
      // 获取分类数据和商品详情
      const categoryResult = await dispatch('fetchCategoriesList')
      const detailResult = await dispatch('fetchGoodsDetail', goodsId)
      
      return {
        success: categoryResult.success && detailResult.success,
        message: categoryResult.success && detailResult.success 
          ? '初始化成功' 
          : '初始化失败'
      }
    },
    
    // 获取商品详情
    async fetchGoodsDetail({ commit }, goodsId) {
      try {
        commit('SET_EDIT_LOADING', true)
        const { data: res } = await axios.get(`goods/${goodsId}`)
        
        if (res.meta.status !== 200) {
          throw new Error('获取商品详情失败')
        }
        
        const goods = res.data
        
        // 解析商品分类字符串为数组
        const parseGoodsCat = (catStr) => {
          if (!catStr) return []
          return catStr.split(',').map(id => parseInt(id))
        }
        
        // 填充表单数据
        const editFormData = {
          goods_name: goods.goods_name,
          goods_price: goods.goods_price,
          goods_weight: goods.goods_weight,
          goods_number: goods.goods_number,
          goods_cat: parseGoodsCat(goods.goods_cat),
          pics: goods.pics || [],
          goods_introduce: goods.goods_introduce || '',
          attrs: goods.attrs || []
        }
        
        commit('SET_EDIT_FORM', editFormData)
        
        // 设置文件列表用于显示现有图片
        const fileList = (goods.pics || []).map(pic => ({
          name: pic.pics_id,
          url: `http://127.0.0.1:8888/${pic.pics_mid}`
        }))
        commit('SET_EDIT_FILE_LIST', fileList)
        
        return { success: true, message: '获取商品详情成功' }
      } catch (error) {
        console.error('获取商品详情失败:', error)
        return { 
          success: false, 
          message: error.message || '获取商品详情失败' 
        }
      } finally {
        commit('SET_EDIT_LOADING', false)
      }
    },
    
    // 获取编辑模式的动态参数列表
    async fetchEditManyAttributes({ commit }, cateId) {
      try {
        const { data: res } = await axios.get(`categories/${cateId}/attributes`, {
          params: { sel: 'many' }
        })
        
        if (res.meta.status !== 200) {
          throw new Error('获取动态参数列表失败')
        }
        
        // 处理属性值数组
        res.data.forEach(item => {
          item.attr_vals = item.attr_vals.length === 0 ? [] : item.attr_vals.split(' ')
        })
        
        commit('SET_EDIT_MANY_TABLE_DATA', res.data)
        return { success: true }
      } catch (error) {
        console.error('获取动态参数列表失败:', error)
        return { 
          success: false, 
          message: error.message || '获取动态参数列表失败' 
        }
      }
    },
    
    // 获取编辑模式的静态属性列表
    async fetchEditOnlyAttributes({ commit }, cateId) {
      try {
        const { data: res } = await axios.get(`categories/${cateId}/attributes`, {
          params: { sel: 'only' }
        })
        
        if (res.meta.status !== 200) {
          throw new Error('获取静态属性列表失败')
        }
        
        commit('SET_EDIT_ONLY_TABLE_DATA', res.data)
        return { success: true }
      } catch (error) {
        console.error('获取静态属性列表失败:', error)
        return { 
          success: false, 
          message: error.message || '获取静态属性列表失败' 
        }
      }
    },
    
    // 处理编辑模式的级联选择器变化
    handleEditCascaderChange({ commit, state }) {
      if (state.editForm.goods_cat.length !== 3) {
        commit('UPDATE_EDIT_FORM_FIELD', { field: 'goods_cat', value: [] })
      }
    },
    
    // 处理编辑模式的图片上传成功
    handleEditImageUploadSuccess({ commit }, response) {
      const picInfo = { pic: response.data.tmp_path }
      commit('ADD_EDIT_PICTURE', picInfo)
    },
    
    // 处理编辑模式的图片移除
    handleEditImageRemove({ commit, state }, { file, index }) {
      if (index !== undefined) {
        // 移除现有图片
        commit('REMOVE_EDIT_PICTURE', index)
      } else {
        // 移除新上传的图片
        const filePath = file.response ? file.response.data.tmp_path : file.url
        const picIndex = state.editForm.pics.findIndex(x => x.pic === filePath)
        if (picIndex !== -1) {
          commit('REMOVE_EDIT_PICTURE', picIndex)
        }
      }
    },
    
    // 处理编辑模式的图片预览
    handleEditImagePreview({ commit }, file) {
      const previewUrl = file.response ? file.response.data.url : file.url
      commit('SET_PREVIEW_PATH', previewUrl)
      commit('SET_PREVIEW_DIALOG_VISIBLE', true)
    },
    
    // 更新商品
    async updateGoods({ commit, state }) {
      try {
        commit('SET_LOADING', true)
        
        // 使用lodash深拷贝表单数据
        const form = JSON.parse(JSON.stringify(state.editForm))
        form.goods_cat = form.goods_cat.join(',')
        
        // 重置属性数组
        form.attrs = []
        
        // 处理动态参数
        state.editManyTableData.forEach(item => {
          const newInfo = {
            attr_id: item.attr_id,
            attr_value: item.attr_vals.join(' ')
          }
          form.attrs.push(newInfo)
        })
        
        // 处理静态属性
        state.editOnlyTableData.forEach(item => {
          const newInfo = {
            attr_id: item.attr_id,
            attr_value: item.attr_vals
          }
          form.attrs.push(newInfo)
        })
        
        const { data: res } = await axios.put(`goods/${state.currentGoodsId}`, form)
        
        if (res.meta.status !== 200) {
          throw new Error('更新商品信息失败！')
        }
        
        return { success: true, message: '更新商品信息成功！' }
      } catch (error) {
        console.error('更新商品失败:', error)
        return { 
          success: false, 
          message: error.message || '更新商品信息失败！' 
        }
      } finally {
        commit('SET_LOADING', false)
      }
    }
  },

  getters: {
    // 获取商品列表
    getGoodsList: state => state.goodsList,
    
    // 获取分页信息
    getQueryInfo: state => state.queryInfo,
    
    // 获取总数
    getTotal: state => state.total,
    
    // 获取加载状态
    getLoading: state => state.loading,
    
    // 商品添加相关 getters
    // 获取激活步骤索引
    getActiveIndex: state => state.activeIndex,
    
    // 获取添加表单数据
    getAddForm: state => state.addForm,
    
    // 获取商品分类数据
    getCategoriesList: state => state.categoriesList,
    
    // 获取级联选择器配置
    getCateProps: state => state.cateProps,
    
    // 获取动态参数数据
    getManyTableData: state => state.manyTableData,
    
    // 获取静态属性数据
    getOnlyTableData: state => state.onlyTableData,
    
    // 获取上传配置
    getUploadConfig: state => state.uploadConfig,
    
    // 获取预览路径
    getPreviewPath: state => state.previewPath,
    
    // 获取预览对话框状态
    getPreviewDialogVisible: state => state.previewDialogVisible,
    
    // 计算当前分类ID
    getCurrentCateId: state => {
      if (state.addForm.goods_cat.length === 3) {
        return state.addForm.goods_cat[2]
      }
      return null
    },
    
    // 商品编辑相关 getters
    // 获取编辑模式的激活步骤索引
    getEditActiveIndex: state => state.editActiveIndex,
    
    // 获取编辑表单数据
    getEditForm: state => state.editForm,
    
    // 获取编辑模式的动态参数数据
    getEditManyTableData: state => state.editManyTableData,
    
    // 获取编辑模式的静态属性数据
    getEditOnlyTableData: state => state.editOnlyTableData,
    
    // 获取当前编辑的商品ID
    getCurrentGoodsId: state => state.currentGoodsId,
    
    // 获取编辑模式的文件列表
    getEditFileList: state => state.editFileList,
    
    // 获取编辑页面加载状态
    getEditLoading: state => state.editLoading,
    
    // 计算编辑模式的当前分类ID
    getEditCurrentCateId: state => {
      if (state.editForm.goods_cat.length === 3) {
        return state.editForm.goods_cat[2]
      }
      return null
    },
    
    // 获取完整的图片URL方法
    getFullImageUrl: () => (relativePath) => {
      if (!relativePath) return ''
      return `http://127.0.0.1:8888/${relativePath}`
    }
  }
}

export default goods