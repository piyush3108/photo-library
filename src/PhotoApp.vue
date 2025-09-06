<template>
  <layout>
    <template #header> Photo Library </template>

    <template #sidebar>
      <album v-for="album in albums" :key="album.id" :album="album"></album>

    </template>

    <template #content>
      <router-view />
    </template>
  </layout>
</template>
<script lang="ts">
import { onMounted, computed } from 'vue'
import { useStore } from 'vuex'
import Layout from './Layout.vue'
import Album from './Album.vue'

export default {
  components: {
    Layout, Album
  },

  setup() {
    const store = useStore();
    const albums = computed(() => {
      return store.state.albums.allAlbums;
    })
    const photos = computed(() => {
      return store.state.photos.allPhotos;
    })

    onMounted(() => {
      store.dispatch('albums/fetch');
    });
    return {
      albums, photos
    }
  },
}
</script>
<style scoped>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
}
</style>
