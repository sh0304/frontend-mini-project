import { useUserStore } from '@/stores/userStore';
import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/UserLogin.vue'),
  },
  {
    path: '/backoffice/login',
    name: 'BackofficeLogin',
    component: () => import('@/views/auth/BackofficeLogin.vue'),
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
  history: createWebHashHistory(),
  routes,
});

// Navigation Guard - 로그인 체크
router.beforeEach((to, _from, next) => {
  const userStore = useUserStore();
  const isLoginPage = to.path === '/login' || to.path === '/backoffice/login';

  // 로그인 페이지는 항상 접근 허용
  if (isLoginPage) {
    next();
    return;
  }

  // 인증되지 않은 경우 로그인 페이지로 이동
  if (!userStore.isLoggedIn) {
    const loginPath = to.path.startsWith('/backoffice') ? '/backoffice/login' : '/login';
    next(loginPath);
    return;
  }

  // 인증된 경우 정상 진행
  next();
});

export default router;
