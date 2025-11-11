# Vue 애플리케이션 실행 순서

## 전체 흐름
```
index.html → main.ts → App.vue → Router → 페이지 컴포넌트
```

---

## 진입점: `index.html`

브라우저가 가장 먼저 읽는 파일입니다.
```html
<!doctype html>
<html lang="en">
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>

```

- `<div id="app">`: Vue 앱이 렌더링될 빈 컨테이너
- `main.ts`: Vue 앱을 시작하는 스크립트 파일

---

## 앱 설정: `main.ts`

Vue 앱을 생성하고 필요한 플러그인을 설치합니다.
```typescript
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from './router';
import App from './App.vue';

const app = createApp(App);      // Vue 앱 생성
const pinia = createPinia();     // 상태 관리 생성

app.use(pinia);                  // 플러그인 설치
app.use(router);
app.use(ElementPlus);

app.mount('#app');               // #app에 마운트
```

**실행 순서:**
1. Vue 앱 인스턴스 생성
2. 플러그인 설치 (Pinia, Router, ElementPlus)
3. `index.html`의 `#app`에 마운트

---

## 루트 컴포넌트: `App.vue`

앱의 최상위 컴포넌트입니다.
```vue
<template>
  <router-view />
</template>
```

- `<router-view />`: 현재 경로에 맞는 컴포넌트를 표시

---

## 라우터: `router/index.ts`

페이지 경로와 컴포넌트를 매핑합니다.
```typescript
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
```

### Navigation Guard: 인증 체크

**동작 방식:**
모든 페이지 이동 전에 실행
- 비로그인 상태면 → 로그인 페이지로 리다이렉트
- 로그인 상태면 → 정상 진행
```typescript
router.beforeEach((to, from, next) => {
  const userStore = useUserStore();
  const isLoginPage = to.path === '/login' || to.path === '/backoffice/login';

  // 로그인 페이지는 접근 허용
  if (isLoginPage) {
    next();
    return;
  }

  // 인증 안 되면 로그인 페이지로
  if (!userStore.isLoggedIn) {
    const loginPath = to.path.startsWith('/backoffice') 
      ? '/backoffice/login' 
      : '/login';
    next(loginPath);
    return;
  }

  // 인증되면 정상 진행
  next();
});
```

### 페이지 렌더링 흐름
```
사용자가 /survey 접속
    ↓
router가 '/survey' 경로 확인
    ↓
beforeEach 실행 (로그인 체크)
    ↓
인증 통과
    ↓
MainLayout 컴포넌트 렌더링
    ↓
MainLayout의 <router-view>에 SurveyList 렌더링
    ↓
화면 표시 완료
```