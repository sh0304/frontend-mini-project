<script setup lang="ts">
import { useUserStore } from '@/stores/userStore';
import BaseLoginForm from '@/components/common/BaseLoginForm.vue';
import type { LoginForm } from '@/types/types';
import { USER_ROLE } from '@/utils/util';
import RegisterFormDialog from './RegisterFormDialog.vue';
import { ref } from 'vue';

// user 스토어
const { login } = useUserStore();

const isDialogOpen = ref<boolean>(false);

const handleLogin = async (data: LoginForm) => {
  await login({ data, role: USER_ROLE.USER });
};

const handleRegister = () => {
  isDialogOpen.value = true;
};
</script>

<template>
  <base-login-form
    title="설문 시스템"
    subTitle="투표에 참여하세요!"
    role-type="USER"
    @login="handleLogin"
    @register="handleRegister"
  />
  <register-form-dialog v-model:open="isDialogOpen" />
</template>
