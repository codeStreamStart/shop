import Vue from 'vue'
import Vuex from 'vuex'
import user from './modules/user'
import roles from './modules/roles'
import rights from './modules/rights'
import categories from './modules/categories'
import goods from './modules/goods'
import orders from './modules/orders'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    user,
    roles,
    rights,
    categories,
    goods,
    orders
  }
})