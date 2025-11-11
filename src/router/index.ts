import { useUserStore } from '@/stores/userStore';
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/survey',
    children: [
      // 사용자 영역
      {
        path: '/survey',
        name: 'SurveyList',
        component: () => import('@/views/survey/SurveyList.vue'),
      },
      {
        path: '/survey/:id',
        name: 'SurveyDetail',
        component: () => import('@/views/survey/SurveyDetail.vue'),
      },
      // 관리자 영역
      {
        path: '/backoffice/survey',
        name: 'BackofficeSurveyList',
        component: () => import('@/views/backoffice/BackofficeSurveyList.vue'),
      },
      {
        path: '/backoffice/survey/create',
        name: 'SurveyCreate',
        component: () => import('@/views/backoffice/SurveyCreate.vue'),
      },
      {
        path: '/backoffice/survey/result/:id',
        name: 'SurveyResult',
        component: () => import('@/views/backoffice/SurveyResult.vue'),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation Guard - 로그인 체크
router.beforeEach((to, _from, next) => {
  const userStore = useUserStore();
  const isLoginPage = to.path === '/login';

  // 로그인 페이지는 접근 허용
  if (isLoginPage) {
    next();
    return;
  }

  // 인증 안 되면 로그인 페이지로 이동
  if (!userStore.isLoggedIn) {
    next('/login');
    return;
  }

  /// 인증되면 정상 진행
  next();
});

export default router;
