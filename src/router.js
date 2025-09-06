import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('./PhotoApp.vue'),
      children: [
        {
          path: 'albums/:id',
          component: () => import('./Photo.vue'),
        },
      ],
    },
  ],
})
