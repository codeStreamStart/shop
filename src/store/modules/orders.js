import axios from 'axios'

const orders = {
  namespaced: true,
  
  state: {
    // 订单列表数据
    orderList: [],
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
    
    // 修改地址对话框状态
    addressVisible: false,
    // 地址表单数据
    addressForm: {
      address1: [],
      address2: ''
    },
    
    // 物流进度对话框状态
    progressVisible: false,
    // 物流进度信息
    progressInfo: [],
    
    // 搜索关键词
    searchQuery: ''
  },

  mutations: {
    // 设置订单列表
    SET_ORDER_LIST(state, { orders, total }) {
      state.orderList = orders
      state.total = total
    },
    
    // 更新查询信息
    SET_QUERY_INFO(state, queryInfo) {
      state.queryInfo = { ...state.queryInfo, ...queryInfo }
    },
    
    // 重置查询条件
    RESET_QUERY(state) {
      state.queryInfo.query = ''
      state.searchQuery = ''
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
      state.searchQuery = query
    },
    
    // 设置加载状态
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    
    // 地址对话框相关 mutations
    SET_ADDRESS_VISIBLE(state, visible) {
      state.addressVisible = visible
    },
    
    // 更新地址表单字段
    UPDATE_ADDRESS_FORM_FIELD(state, { field, value }) {
      state.addressForm[field] = value
    },
    
    // 设置地址表单数据
    SET_ADDRESS_FORM(state, form) {
      state.addressForm = { ...state.addressForm, ...form }
    },
    
    // 重置地址表单
    RESET_ADDRESS_FORM(state) {
      state.addressForm = {
        address1: [],
        address2: ''
      }
    },
    
    // 物流进度相关 mutations
    SET_PROGRESS_VISIBLE(state, visible) {
      state.progressVisible = visible
    },
    
    SET_PROGRESS_INFO(state, progressInfo) {
      state.progressInfo = progressInfo
    }
  },

  actions: {
    // 获取订单列表
    async fetchOrderList({ commit, state }) {
      try {
        commit('SET_LOADING', true)
        const { data: res } = await axios.get('orders', {
          params: state.queryInfo
        })
        
        if (res.meta.status !== 200) {
          throw new Error('获取订单列表失败')
        }
        
        commit('SET_ORDER_LIST', {
          orders: res.data.goods,
          total: res.data.total
        })
        
        return { success: true, message: '获取订单列表成功' }
      } catch (error) {
        console.error('获取订单列表失败:', error)
        return { 
          success: false, 
          message: error.message || '获取订单列表失败' 
        }
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    // 搜索订单
    async searchOrders({ dispatch, commit }, query = '') {
      commit('UPDATE_SEARCH_QUERY', query)
      commit('SET_PAGE_NUM', 1) // 搜索时重置到第一页
      return await dispatch('fetchOrderList')
    },
    
    // 分页处理
    async handlePageSizeChange({ dispatch, commit }, pagesize) {
      commit('SET_PAGE_SIZE', pagesize)
      return await dispatch('fetchOrderList')
    },
    
    async handlePageChange({ dispatch, commit }, pagenum) {
      commit('SET_PAGE_NUM', pagenum)
      return await dispatch('fetchOrderList')
    },
    
    // 清空搜索
    async clearSearch({ dispatch, commit }) {
      commit('RESET_QUERY')
      commit('SET_PAGE_NUM', 1)
      return await dispatch('fetchOrderList')
    },
    
    // 显示修改地址对话框
    showAddressDialog({ commit }) {
      commit('SET_ADDRESS_VISIBLE', true)
    },
    
    // 关闭修改地址对话框
    closeAddressDialog({ commit }) {
      commit('SET_ADDRESS_VISIBLE', false)
      commit('RESET_ADDRESS_FORM')
    },
    
    // 获取物流进度
    async fetchProgressInfo({ commit }, trackingNumber = '804909574412544580') {
      try {
        const { data: res } = await axios.get(`/kuaidi/${trackingNumber}`)
        
        if (res.meta.status !== 200) {
          throw new Error('获取物流进度失败')
        }
        
        commit('SET_PROGRESS_INFO', res.data)
        commit('SET_PROGRESS_VISIBLE', true)
        
        return { success: true, message: '获取物流进度成功' }
      } catch (error) {
        console.error('获取物流进度失败:', error)
        return { 
          success: false, 
          message: error.message || '获取物流进度失败' 
        }
      }
    },
    
    // 关闭物流进度对话框
    closeProgressDialog({ commit }) {
      commit('SET_PROGRESS_VISIBLE', false)
      commit('SET_PROGRESS_INFO', [])
    },
    
    // 更新订单信息（为将来的编辑功能预留）
    async updateOrder({ dispatch }, { orderId, orderData }) {
      try {
        const { data: res } = await axios.put(`orders/${orderId}`, orderData)
        
        if (res.meta.status !== 200) {
          throw new Error('更新订单信息失败')
        }
        
        // 更新成功后重新获取列表
        await dispatch('fetchOrderList')
        return { success: true, message: '更新订单信息成功' }
      } catch (error) {
        console.error('更新订单失败:', error)
        return { 
          success: false, 
          message: error.message || '更新订单信息失败' 
        }
      }
    }
  },

  getters: {
    // 获取订单列表
    getOrderList: state => state.orderList,
    
    // 获取分页信息
    getQueryInfo: state => state.queryInfo,
    
    // 获取总数
    getTotal: state => state.total,
    
    // 获取加载状态
    getLoading: state => state.loading,
    
    // 获取搜索关键词
    getSearchQuery: state => state.searchQuery,
    
    // 地址相关 getters
    getAddressVisible: state => state.addressVisible,
    getAddressForm: state => state.addressForm,
    
    // 物流进度相关 getters
    getProgressVisible: state => state.progressVisible,
    getProgressInfo: state => state.progressInfo,
    
    // 格式化订单状态
    getFormattedPayStatus: () => (status) => {
      return status === '1' ? '已付款' : '未付款'
    },
    
    // 格式化订单数据（为了兼容原组件中的 orderlist 变量名）
    getFormattedOrderList: state => state.orderList
  }
}

export default orders