<script setup lang="ts">
import BaseLoginForm from '@/components/common/BaseLoginForm.vue';
import { useUserStore } from '@/stores/userStore';
import type { LoginForm } from '@/types/types';
import { USER_ROLE } from '@/utils/util';

// user 스토어
const { login } = useUserStore();

const handleLogin = async (data: LoginForm) => {
  await login({ data, role: USER_ROLE.ADMIN });
};
</script>

<template>
  <BaseLoginForm
    title="관리자 로그인"
    subTitle="관리자 전용 페이지입니다."
    role-type="ADMIN"
    @login="handleLogin"
  />
</template>
