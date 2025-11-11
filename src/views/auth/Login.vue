<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { Document, User, Lock, UserFilled } from '@element-plus/icons-vue';
import { useUserStore } from '@/stores/userStore';
import RegisterFormDialog from './RegisterFormDialog.vue';
import type { LoginForm } from '@/types/types';
import { USER_ROLE } from '@/utils/util';

const router = useRouter();
const { login } = useUserStore();

const isAdminMode = ref<boolean>(false);
const isDialogOpen = ref<boolean>(false);

const loginForm = reactive<LoginForm>({
  userName: '',
  password: '',
});

// 모드에 따른 텍스트
const title = computed(() => 
  isAdminMode.value ? '관리자 로그인' : '설문 시스템'
);

const subTitle = computed(() => 
  isAdminMode.value ? '관리자 전용 페이지입니다.' : '투표에 참여하세요!'
);

const handleLogin = async () => {
  if (!loginForm.userName) {
    ElMessage.warning('아이디를 입력해주세요');
    return;
  }

  if (isAdminMode.value && !loginForm.password) {
    ElMessage.warning('비밀번호를 입력해주세요');
    return;
  }

  const role = isAdminMode.value ? USER_ROLE.ADMIN : USER_ROLE.USER;
  const isLogin = await login({ data: loginForm, role });

  if (isLogin) {
    const redirectPath = isAdminMode.value ? '/backoffice/survey' : '/';
    router.push(redirectPath);
  }
};

const handleRegister = () => {
  isDialogOpen.value = true;
};

// 토글 변경 시 폼 초기화
const handleModeChange = () => {
  loginForm.userName = '';
  loginForm.password = '';
};
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4"
  >
    <div class="max-w-md w-full">
      <el-card class="rounded-xl">
        <!-- 모드 토글 스위치 -->
        <div class="flex justify-end mb-4">
          <el-switch
            v-model="isAdminMode"
            active-text="관리자"
            inactive-text="사용자"
            @change="handleModeChange"
          />
        </div>

        <!-- 헤더 -->
        <div class="text-center mb-8">
          <div
            class="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4"
          >
            <el-icon :size="32" color="#6366f1"><Document /></el-icon>
          </div>
          <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ title }}</h1>
          <p class="text-gray-600">{{ subTitle }}</p>
        </div>

        <!-- 로그인 폼 -->
        <el-form :model="loginForm" @submit.prevent="handleLogin">
          <el-form-item>
            <el-input
              v-model="loginForm.userName"
              placeholder="아이디"
              size="large"
              :prefix-icon="User"
              clearable
            />
          </el-form-item>

          <!-- 관리자 모드일 때만 비밀번호 필드 -->
          <el-form-item v-if="isAdminMode">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="비밀번호"
              size="large"
              :prefix-icon="Lock"
              show-password
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" size="large" class="w-full" @click="handleLogin">
              로그인
            </el-button>
          </el-form-item>
        </el-form>

        <!-- 사용자 등록 버튼 (사용자 모드일 때만) -->
        <div v-if="!isAdminMode" class="flex">
          <el-button size="large" class="w-full" @click="handleRegister">
            <span class="flex items-center justify-center gap-2">
              <el-icon><UserFilled /></el-icon>
              사용자 등록
            </span>
          </el-button>
        </div>
      </el-card>
    </div>
  </div>

  <!-- 등록 다이얼로그 -->
  <register-form-dialog v-model:open="isDialogOpen" />
</template>