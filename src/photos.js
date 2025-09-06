export const photos = {
  namespaced: true,

  state() {
    return {
      allPhotos: [],
      cache: {},
      selectedAlbumId: null,
    }
  },

  mutations: {
    setPhotosForCurrentAlbum(state, { photos, albumId }) {
      state.allPhotos = photos
      state.cache[albumId] = photos
    },
    setSelectedAlbumId(state, albumId) {
      state.selectedAlbumId = albumId
    },
  },

  actions: {
    async getByAlbum(ctx, albumId) {
      if (ctx.state.cache[albumId]) {
        ctx.commit('setPhotosForCurrentAlbum', {
          photos: ctx.state.cache[albumId],
          albumId,
        })
        return
      }
      const res = await fetch(`https://jsonplaceholder.typicode.com/photos?albumId=${albumId}`)
      const json = await res.json()
      ctx.commit('setPhotosForCurrentAlbum', { photos: json, albumId })
    },
  },
}
