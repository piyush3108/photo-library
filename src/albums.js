export const albums = {
  namespaced: true,

  state() {
    return {
      allAlbums: [],
    }
  },

  mutations: {
    setAlbums(state, items) {
      state.allAlbums = items
    },
  },

  actions: {
    async fetch(ctx) {
      const res = await fetch('https://jsonplaceholder.typicode.com/albums')
      const json = await res.json()
      ctx.commit('setAlbums', json)
    },
  },
}
