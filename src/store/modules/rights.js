import axios from 'axios'

const rights = {
  namespaced: true,
  
  state: {
    // 权限列表（树形结构）
    rightsList: [],
    // 权限树属性配置
    treeProps: {
      label: 'authName',
      children: 'children'
    },
    // 加载状态
    loading: false
  },

  mutations: {
    // 设置权限列表
    SET_RIGHTS_LIST(state, rightsList) {
      state.rightsList = rightsList
    },
    
    // 设置加载状态
    SET_LOADING(state, loading) {
      state.loading = loading
    }
  },

  actions: {
    // 获取权限树形数据
    async fetchRightsTree({ commit }) {
      try {
        commit('SET_LOADING', true)
        const { data: res } = await axios.get('rights/tree')
        
        if (res.meta.status !== 200) {
          throw new Error('获取权限数据失败！')
        }
        
        commit('SET_RIGHTS_LIST', res.data)
        return { success: true }
      } catch (error) {
        console.error('获取权限数据失败:', error)
        return { 
          success: false, 
          message: error.message || '获取权限数据失败！' 
        }
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    // 获取权限列表数据
    async fetchRightsList({ commit }) {
      try {
        commit('SET_LOADING', true)
        const { data: res } = await axios.get('rights/list')
        
        if (res.meta.status !== 200) {
          throw new Error('获取权限列表失败！')
        }
        
        commit('SET_RIGHTS_LIST', res.data)
        return { success: true }
      } catch (error) {
        console.error('获取权限列表失败:', error)
        return { 
          success: false, 
          message: error.message || '获取权限列表失败！' 
        }
      } finally {
        commit('SET_LOADING', false)
      }
    }
  },

  getters: {
    // 获取权限列表
    getRightsList: state => state.rightsList,
    
    // 获取树形属性配置
    getTreeProps: state => state.treeProps,
    
    // 获取加载状态
    getLoading: state => state.loading
  }
}

export default rights