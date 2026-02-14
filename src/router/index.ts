import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/course-list',
      name: 'course-list',
      component: () => import('@/views/CourseList.vue'),
    },
  ],
})

export default router
