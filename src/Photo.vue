<template>
  <div v-if="photos.length === 0">Select an album to see photos</div>
  <div v-else>
    <div v-for="photo in photos" :key="photo.id" style="display: block; margin: 10px; text-align: center;">
      <img :src="photo.thumbnailUrl" :alt="photo.title" class="photo-img" />
      <div class="photo-actions">
        <!-- <button @click="likePhoto(photo)" :class="{ liked: photo.liked }"> -->
        <button :class="{ liked: photo.liked }">
          ❤️ {{ photo.likes || 0 }}
        </button>
        <!-- <button @click="sharePhoto(photo)"> -->
        <button>
          📤 Share
        </button>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { onMounted, watchEffect, computed } from 'vue'
import { useRoute } from 'vue-router';
import { useStore } from 'vuex'

export default {

  setup() {
    const store = useStore();
    const route = useRoute();

    watchEffect(() => {
      if (route.params.id) {
        const albumId = route.params.id
        if (albumId) {
          store.dispatch('photos/getByAlbum', albumId);
        }
      }
    });

    const photos = computed(() => {
      return store.state.photos.allPhotos;
    })

    onMounted(() => {
      store.dispatch('albums/fetch');
    });
    return {
      photos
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
