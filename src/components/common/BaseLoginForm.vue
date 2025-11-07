<script setup lang="ts">
import { computed, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import { Document, User, Lock, UserFilled } from '@element-plus/icons-vue';
import type { LoginFormProps, LoginForm } from '@/types/types';
import { USER_ROLE } from '@/utils/util';

const props = defineProps<LoginFormProps>();
const emits = defineEmits<{
  (e: 'login', data: LoginForm): void;
  (e: 'register'): void;
}>();

const loginForm = reactive<LoginForm>({
  userName: '',
  password: '',
});

const isAdmin = computed<boolean>(() => props.roleType === USER_ROLE.ADMIN);

const handleLogin = () => {
  if (!loginForm.userName) {
    ElMessage.warning('아이디를 입력해주세요');
    return;
  }

  if (isAdmin.value && !loginForm.password) {
    ElMessage.warning('비밀번호를 입력해주세요');
    return;
  }

  emits('login', {
    userName: loginForm.userName,
    password: loginForm.password,
  });
};
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4"
  >
    <div class="max-w-md w-full">
      <el-card class="rounded-xl">
        <!-- 헤더 -->
        <div class="text-center mb-8">
          <div
            class="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4"
          >
            <el-icon :size="32" color="#6366f1"><Document /></el-icon>
          </div>
          <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ props.title }}</h1>
          <p class="text-gray-600">{{ props.subTitle }}</p>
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

          <!-- 관리자 전용 비밀번호 필드 -->
          <el-form-item v-if="isAdmin">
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

        <!-- 등록 버튼 (일반 사용자 전용) -->
        <div v-if="!isAdmin" class="flex">
          <el-button size="large" class="w-full" @click="emits('register')">
            <span class="flex items-center justify-end gap-2">
              <el-icon><UserFilled /></el-icon>
              사용자 등록
            </span>
          </el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>
