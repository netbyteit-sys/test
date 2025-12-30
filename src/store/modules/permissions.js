// Exemple de module Vuex pour la gestion des permissions
// À adapter selon votre structure existante

const state = {
  permissions: []
}

const mutations = {
  SET_PERMISSIONS(state, permissions) {
    state.permissions = permissions
  }
}

const getters = {
  hasPermission: (state) => (permission) => {
    return state.permissions.includes(permission)
  },
  permissions: (state) => state.permissions
}

const actions = {
  setPermissions({ commit }, permissions) {
    commit('SET_PERMISSIONS', permissions)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  getters,
  actions
}
